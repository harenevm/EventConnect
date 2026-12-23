import { useState } from "react";
import AppLayout from "../components/AppLayout";
import { Input, TextArea, Button, Card, PageTitle } from "../components/UITheme";

export default function OrganizerDashboard() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [link, setLink] = useState("");
  const [file, setFile] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("title", title);
    fd.append("description", desc);
    fd.append("link", link);
    fd.append("image", file);

    const res = await fetch("http://localhost:5000/organizer/upload-event", {
      method: "POST",
      body: fd,
    });

    const j = await res.json();
    alert(j.message);
  };

  return (
    <AppLayout>
      <Card>
        <PageTitle>Organizer — Upload Event</PageTitle>

        <form onSubmit={submit} className="space-y-4">

          <Input
            placeholder="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <TextArea
            placeholder="Event Description"
            rows={5}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />

          <Input
            placeholder="Registration Link (optional)"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />

          <Input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <Button type="submit" className="w-full">
            Upload Event
          </Button>
        </form>
      </Card>
    </AppLayout>
  );
}
