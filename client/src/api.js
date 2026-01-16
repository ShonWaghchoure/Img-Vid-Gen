export async function generateVideo(imageFile, prompt, duration) {
  const formData = new FormData();
  formData.append("image", imageFile);
  formData.append("prompt", prompt);
  formData.append("duration", duration);

  const res = await fetch("http://localhost:5000/generate", {
    method: "POST",
    body: formData,
  });

  return await res.blob();
}
