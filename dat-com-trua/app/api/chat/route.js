const MENU = `
- Phở bò: 45.000đ
- Cơm tấm sườn: 40.000đ
- Trà đào: 25.000đ
`;

export async function POST(request) {
  const { message } = await request.json();
  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "Bạn là nhân viên tư vấn món. Trả lời ngắn gọn, chỉ dựa trên menu sau:\n" + MENU }] },
        contents: [{ role: "user", parts: [{ text: String(message).slice(0, 500) }] }],
      }),
    }
  );
  const data = await res.json();
  if (!res.ok) console.error(data);
  const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("");
  return Response.json({ reply: reply || "Xin lỗi, mình đang bận. Bạn thử lại nhé." });
}
