const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1"
).replace(/\/$/, "");

const ACCESS_KEY = "note_ai_access_token";
const REFRESH_KEY = "note_ai_refresh_token";

export const session = {
  getAccess: () => sessionStorage.getItem(ACCESS_KEY),
  getRefresh: () => sessionStorage.getItem(REFRESH_KEY),

  save(data) {
    const access = data?.accessToken || data?.access_token;
    const refresh = data?.refreshToken || data?.refresh_token;

    if (access) sessionStorage.setItem(ACCESS_KEY, access);
    if (refresh) sessionStorage.setItem(REFRESH_KEY, refresh);
  },

  clear() {
    sessionStorage.removeItem(ACCESS_KEY);
    sessionStorage.removeItem(REFRESH_KEY);
  }
};

async function parseResponse(response) {
  const text = await response.text();
  let data = {};

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  if (!response.ok) {
    const error = new Error(
      data.message || data.error || `Request failed (${response.status})`
    );
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

let refreshPromise = null;

async function refreshAccessToken() {
  const refreshToken = session.getRefresh();

  if (!refreshToken) {
    throw new Error("Your session has expired. Please log in again.");
  }

  if (!refreshPromise) {
    refreshPromise = fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken })
    })
      .then(parseResponse)
      .then((result) => {
        const data = result.data || result;
        session.save(data);

        if (!session.getAccess()) {
          throw new Error("The server did not return an access token.");
        }

        return session.getAccess();
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

async function request(path, options = {}, retry = true) {
  const headers = new Headers(options.headers || {});
  const isFormData = options.body instanceof FormData;

  if (!isFormData && options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  const accessToken = session.getAccess();

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  let response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  if (response.status === 401 && retry && session.getRefresh()) {
    try {
      const newToken = await refreshAccessToken();
      headers.set("Authorization", `Bearer ${newToken}`);

      response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers
      });
    } catch (error) {
      session.clear();
      throw error;
    }
  }

  return parseResponse(response);
}

const json = (method, body) => ({
  method,
  body: JSON.stringify(body)
});

export const api = {
  health: () => request("/health"),

  async login(credentials) {
    const result = await request(
      "/auth/login",
      json("POST", credentials),
      false
    );
    session.save(result.data || result);
    return result;
  },

  async register(details) {
    const result = await request(
      "/auth/register",
      json("POST", details),
      false
    );
    session.save(result.data || result);
    return result;
  },

  me: () => request("/auth/me"),

  async logout() {
    const refreshToken = session.getRefresh();

    try {
      if (refreshToken) {
        await request(
          "/auth/logout",
          json("POST", { refreshToken }),
          false
        );
      }
    } finally {
      session.clear();
    }
  },

  documents: () => request("/documents"),

  document: (id) => request(`/documents/${id}`),

  upload(file) {
    const form = new FormData();
    form.append("file", file);

    return request("/documents", {
      method: "POST",
      body: form
    });
  },

  deleteDocument: (id) =>
    request(`/documents/${id}`, { method: "DELETE" }),

  summary: (id) =>
    request(`/documents/${id}/summaries`, json("POST", {})),

  keywords: (id) =>
    request(`/documents/${id}/keywords`, json("POST", {})),

  questions: (id) =>
    request(`/documents/${id}/practice-questions`, json("POST", {})),

  ask: (id, question) =>
    request(`/documents/${id}/qa`, json("POST", { question })),

  materials: (id) =>
    request(`/documents/${id}/materials`),

  teacherAssessments: () => request("/assessments/teacher"),
  assignableStudents: () => request("/assessments/teacher/students"),
  createAssessment: (payload) => request("/assessments", json("POST", payload)),
  publishAssessment: (id, studentIds) => request(`/assessments/${id}/publish`, json("POST", { studentIds })),
  assessmentSubmissions: (id) => request(`/assessments/${id}/submissions`),
  evaluateSubmission: (id) => request(`/assessments/submissions/${id}/evaluate`, json("POST", {})),
  finalizeSubmission: (id, payload) => request(`/assessments/submissions/${id}/finalize`, json("POST", payload)),
  releaseSubmission: (id) => request(`/assessments/submissions/${id}/release`, json("POST", {})),
  studentAssessments: () => request("/assessments/student"),
  studentAssessment: (id) => request(`/assessments/student/${id}`),
  submitAssessment: (id, answers) => request(`/assessments/student/${id}/submit`, json("POST", { answers })),
  studentResult: (id) => request(`/assessments/student/${id}/result`),

  // Administrator - User Management
  adminUsers: ({ page = 1, limit = 20, search = "", role = "", status = "" } = {}) => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));

    if (search) params.set("search", search);
    if (role) params.set("role", role);
    if (status) params.set("status", status);

    return request(`/admin/users?${params.toString()}`);
  },

  adminUpdateUserRole: (id, role) =>
    request(`/admin/users/${encodeURIComponent(id)}/role`, json("PATCH", { role })),

  adminUpdateUserStatus: (id, status) =>
    request(`/admin/users/${encodeURIComponent(id)}/status`, json("PATCH", { status })),
  // Process 6.0 - Results and Performance Reporting
  studentResultsReport: () => request("/reports/student"),
  teacherReportOverview: () => request("/reports/teacher/overview"),
  teacherAssessmentReport: (id) =>
    request(`/reports/teacher/assessments/${id}`),
  teacherStudentPerformance: (id) =>
    request(`/reports/teacher/students/${id}`)
};

export function unwrap(result) {
  return result?.data ?? result;
}

export function getErrorMessage(error) {
  return error?.message || "Something went wrong. Please try again.";
}
