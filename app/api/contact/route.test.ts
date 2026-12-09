import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const fetchMock = vi.fn();

function createRequest(payload: unknown): Request {
  return new Request("https://walkingcaloriecalc.com/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

const validPayload = {
  name: "Alex Morgan",
  email: "alex@example.com",
  subject: "Question about the calculator",
  message: "I have a question.",
  botcheck: "",
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("fetch", fetchMock);
});

describe("POST /api/contact", () => {
  it("sends a validated message through Web3Forms", async () => {
    vi.stubEnv("WEB3FORMS_ACCESS_KEY", "test-access-key");
    fetchMock.mockResolvedValue(Response.json({ success: true }));

    const response = await POST(createRequest(validPayload));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ success: true });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.web3forms.com/submit",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "test-access-key",
          name: "Alex Morgan",
          email: "alex@example.com",
          subject: "Question about the calculator",
          message: "I have a question.",
          replyto: "alex@example.com",
        }),
      }),
    );
  });

  it("rejects invalid submissions without sending email", async () => {
    const response = await POST(createRequest({ ...validPayload, email: "not-an-email" }));

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports missing Web3Forms configuration", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await POST(createRequest(validPayload));

    expect(response.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports Web3Forms failures instead of showing success", async () => {
    vi.stubEnv("WEB3FORMS_ACCESS_KEY", "test-access-key");
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockResolvedValue(Response.json({ success: false }));

    const response = await POST(createRequest(validPayload));

    expect(response.status).toBe(502);
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
