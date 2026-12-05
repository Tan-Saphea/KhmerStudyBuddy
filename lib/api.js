const MESSAGES = {
  400: "ទិន្នន័យមិនត្រឹមត្រូវ សូមព្យាយាមម្ដងទៀត",
  401: "សូមចូលគណនីម្ដងទៀត",
  403: "អ្នកមិនមានសិទ្ធិធ្វើសកម្មភាពនេះទេ",
  404: "រកមិនឃើញទិន្នន័យ",
  429: "សំណើច្រើនពេក សូមរង់ចាំបន្តិច",
  500: "មានបញ្ហាពីម៉ាស៊ីនបម្រើ សូមព្យាយាមម្ដងទៀត",
  502: "AI មិនអាចបង្កើតសំណួរបានទេ សូមព្យាយាមម្ដងទៀត",
  network: "មិនអាចភ្ជាប់បានទេ សូមពិនិត្យអ៊ីនធឺណិត រួចព្យាយាមម្ដងទៀត",
};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export async function api(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(MESSAGES.network, 0);
  }
  if (!res.ok) {
    throw new ApiError(MESSAGES[res.status] ?? MESSAGES[500], res.status);
  }
  return res.json();
}
