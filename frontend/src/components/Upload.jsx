import { uploadFile } from "../services/api";

export default function Upload({ setRecipes, setSelected }) {
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // basic client-side validation
    if (!file.name.endsWith(".xlsx")) {
      alert("Please upload a valid .xlsx Excel file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await uploadFile(formData);

      // backend-level validation check
      if (!res.data.success) {
        alert(res.data.message);
        return;
      }

      setRecipes(res.data.data);
      setSelected(null); // reset selected recipe
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to upload file. Please check Excel format."
      );
    }
  };

  return <input type="file" onChange={handleUpload} />;
}
