import { useCallback, useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import UserRecordCard from "../components/userRecords/UserRecordCard";
import UserRecordForm from "../components/userRecords/UserRecordForm";
import { useDebounce } from "../hooks/useDebounce";
import { useAuth } from "../hooks/useAuth";
import {
  createUserRecord,
  deleteUserRecord,
  getUserRecords,
  updateUserRecord,
} from "../api/userRecord";

export default function Users() {
  const { isAdmin } = useAuth();
  const [userRecords, setUserRecords] = useState([]);
  const [loadedSearch, setLoadedSearch] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    getUserRecords(debouncedSearch.trim())
      .then((data) => {
        if (!ignore) {
          setUserRecords(data);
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

  function openForm(userRecord = {}) {
    setNotice("");
    setError("");
    setEditing(userRecord);
  }

  async function handleCreate(data) {
    const created = await createUserRecord(data);
    setUserRecords((current) => [...current, created]);
    setEditing(null);
    setNotice("User added successfully.");
    setError("");
  }

  async function handleUpdate(data) {
    const updated = await updateUserRecord(editing.id, data);
    setUserRecords((current) =>
      current.map((userRecord) => (userRecord.id === updated.id ? updated : userRecord)),
    );
    setEditing(null);
    setNotice("User updated successfully.");
    setError("");
  }

  const handleDelete = useCallback(async (userRecord) => {
    setNotice("");
    setError("");
    try {
      await deleteUserRecord(userRecord.id);
      setUserRecords((current) => current.filter((item) => item.id !== userRecord.id));
      setNotice("User deleted successfully.");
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
            Users
          </h1>
          <p className="mt-2 text-slate-300">
            Browse and search user records. Admins can add, edit, and delete.
          </p>
        </div>
        {isAdmin && (
          <Button className="w-full sm:w-auto" onClick={() => openForm()}>
            Add user
          </Button>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>
        {isAdmin && editing && (
          <UserRecordForm
            key={editing.id ?? "new"}
            initial={isEditingExisting ? editing : null}
            title={isEditingExisting ? "Edit user" : "Add a user"}
            submitLabel={isEditingExisting ? "Save changes" : "Add user"}
            onSubmit={isEditingExisting ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        )}
        <Input
          id="user-search"
          type="search"
          label="Search by name"
          placeholder="Type a user name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="mt-6">
        {loading && <p className="text-slate-300">Loading user records...</p>}
        {!loading && !error && userRecords.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-700 p-6 text-center text-slate-300">
            No users found. {isAdmin && "Add the first user to get started."}
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {userRecords.map((userRecord) => (
            <UserRecordCard
              key={userRecord.id}
              userRecord={userRecord}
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
