import { useCallback, useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import StudentCard from "../components/students/StudentCard";
import StudentForm from "../components/students/StudentForm";
import { useDebounce } from "../hooks/useDebounce";
import { useAuth } from "../hooks/useAuth";
import {
  createStudent,
  deleteStudent,
  getStudents,
  updateStudent,
} from "../api/student";

export default function Students() {
  const { isAdmin } = useAuth();
  const [students, setStudents] = useState([]);
  const [loadedSearch, setLoadedSearch] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    getStudents(debouncedSearch.trim())
      .then((data) => {
        if (!ignore) {
          setStudents(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoadedSearch(debouncedSearch);
      });
    return () => {
      ignore = true;
    };
  }, [debouncedSearch]);

  function openForm(student = {}) {
    setNotice("");
    setError("");
    setEditing(student);
  }

  async function handleCreate(data) {
    const created = await createStudent(data);
    setStudents((current) => [...current, created]);
    setEditing(null);
    setNotice("Student added successfully.");
    setError("");
  }

  async function handleUpdate(data) {
    const updated = await updateStudent(editing.id, data);
    setStudents((current) =>
      current.map((student) => (student.id === updated.id ? updated : student)),
    );
    setEditing(null);
    setNotice("Student updated successfully.");
    setError("");
  }

  const handleDelete = useCallback(async (student) => {
    setNotice("");
    setError("");
    try {
      await deleteStudent(student.id);
      setStudents((current) => current.filter((item) => item.id !== student.id));
      setNotice("Student deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const isEditingExisting = Boolean(editing?.id);
  const loading = loadedSearch !== debouncedSearch;

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
            Record management
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-100">
            Students
          </h1>
          <p className="mt-2 text-slate-300">
            Browse and search student records. Admins can add, edit, and delete.
          </p>
        </div>
        {isAdmin && (
          <Button className="w-full sm:w-auto" onClick={() => openForm()}>
            Add student
          </Button>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>
        {isAdmin && editing && (
          <StudentForm
            key={editing.id ?? "new"}
            initial={isEditingExisting ? editing : null}
            title={isEditingExisting ? "Edit student" : "Add a student"}
            submitLabel={isEditingExisting ? "Save changes" : "Add student"}
            onSubmit={isEditingExisting ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        )}
        <Input
          id="student-search"
          type="search"
          label="Search by name"
          placeholder="Type a student name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="mt-6">
        {loading && <p className="text-slate-300">Loading students...</p>}
        {!loading && !error && students.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-700 p-6 text-center text-slate-300">
            No students found. {isAdmin && "Add the first student to get started."}
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              canManage={isAdmin}
              onEdit={openForm}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
