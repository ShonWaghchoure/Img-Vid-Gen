export async function generateVideo(imageFile, prompt, duration) {
  const formData = new FormData();
  formData.append("image", imageFile);
  formData.append("prompt", prompt);
  formData.append("duration", duration);

  const backendUrl = new URL(window.location.origin);
  backendUrl.port = "5000";
  const generateUrl = new URL("/generate", backendUrl);

  const res = await fetch(generateUrl, {
    method: "POST",
    body: formData,
  });

  return await res.blob();
}
