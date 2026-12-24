import os
import streamlit as st
from google import genai
from google.genai import types

GEMINI_MODEL = "gemini-3.5-flash-lite"


def get_secret(name):
    """Lấy giá trị từ Streamlit Secrets hoặc biến môi trường."""
    try:
        return st.secrets[name]
    except Exception:
        return os.getenv(name, "")


def get_api_key():
    return get_secret("GOOGLE_API_KEY")


def get_ai_client():
    api_key = get_api_key()
    if not api_key:
        return None
    return genai.Client(api_key=api_key)


def ask_gemini(client, history):
    contents = [
        types.Content(
            role="user" if m["role"] == "user" else "model",
            parts=[types.Part(text=m["content"])],
        )
        for m in history
    ]
    response = client.models.generate_content(
        model=GEMINI_MODEL,
        contents=contents,
        config=types.GenerateContentConfig(
            system_instruction="Bạn là trợ lý AI, trả lời ngắn gọn bằng tiếng Việt."
        ),
    )
    return response.text or "Mình chưa có câu trả lời."


st.title("🤖 Chatbot Gemini")

client = get_ai_client()
if client is None:
    st.error("Chưa có GOOGLE_API_KEY.")
    st.stop()

if "messages" not in st.session_state:
    st.session_state.messages = []

for m in st.session_state.messages:
    with st.chat_message(m["role"]):
        st.markdown(m["content"])

if prompt := st.chat_input("Nhập câu hỏi..."):
    user_msg = {"role": "user", "content": prompt}
    with st.chat_message("user"):
        st.markdown(prompt)
    with st.chat_message("assistant"):
        try:
            answer = ask_gemini(client, st.session_state.messages + [user_msg])
            st.markdown(answer)
            st.session_state.messages += [user_msg, {"role": "assistant", "content": answer}]
        except Exception as e:
            st.error(f"Lỗi gọi Gemini: {e}")
            