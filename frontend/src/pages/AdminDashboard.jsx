import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import {
  createHealthTip,
  deleteHealthTip,
  getBmiCategories,
  getHealthTips,
  updateHealthTip,
} from "../api/wellness";

function TipForm({ initial, categories, onSave, onCancel, busy }) {
  const [title, setTitle] = useState(initial?.tip_title || "");
  const [text, setText] = useState(initial?.tip_text || "");
  const [category, setCategory] = useState(initial?.category_id || "");
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ tip_title: title, tip_text: text, category_id: category || null });
      }}
    >
      <Input id="tip-title" label="Title" maxLength={100} required value={title} onChange={(event) => setTitle(event.target.value)} />
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-300">
        BMI category
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="min-h-11 rounded-lg border border-slate-700 bg-slate-950 px-3.5 text-base font-normal text-slate-100 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
          <option value="">All categories</option>
          {categories.map((item) => <option key={item.id} value={item.id}>{item.category_name}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-300">
        Advice
        <textarea required maxLength={2000} rows={4} value={text} onChange={(event) => setText(event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-3 text-base font-normal text-slate-100 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="Write practical, supportive guidance." />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={busy}>{busy ? "Saving..." : initial ? "Save changes" : "Add health tip"}</Button>
        {initial && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}

export default function AdminDashboard() {
  const [tips, setTips] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let ignore = false;
    Promise.all([getHealthTips(), getBmiCategories()])
      .then(([tipData, categoryData]) => {
        if (!ignore) {
          setTips(tipData.tips || []);
          setCategories(categoryData.categories || []);
        }
      })
      .catch((loadError) => { if (!ignore) setError(loadError.message); });
    return () => { ignore = true; };
  }, []);

  function withCategory(tip) {
    return {
      ...tip,
      category_name: categories.find((item) => String(item.id) === String(tip.category_id))?.category_name || null,
    };
  }

  async function save(data) {
    setBusy(true); setError(""); setNotice("");
    try {
      if (editing) {
        const result = await updateHealthTip(editing.id, data);
        setTips((current) => current.map((tip) => tip.id === result.tip.id ? withCategory(result.tip) : tip));
        setNotice("Health tip updated.");
      } else {
        const result = await createHealthTip(data);
        setTips((current) => [...current, withCategory(result.tip)]);
        setNotice("Health tip added.");
      }
      setEditing(null);
    } catch (saveError) { setError(saveError.message); }
    finally { setBusy(false); }
  }

  async function remove(id) {
    if (!window.confirm("Delete this health tip?")) return;
    try {
      await deleteHealthTip(id);
      setTips((current) => current.filter((tip) => tip.id !== id));
      setNotice("Health tip deleted."); setError("");
    } catch (removeError) { setError(removeError.message); }
  }

  return (
    <Container className="py-8 sm:py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-500">Admin workspace</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">Manage wellness content</h1>
      <p className="mt-2 max-w-2xl text-slate-300">Keep BMI guidance useful and up to date. Changes here appear in the health tips experience.</p>
      <div className="mt-5 flex flex-col gap-3"><Alert type="success">{notice}</Alert><Alert>{error}</Alert></div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <h2 className="mb-4 text-xl font-bold text-slate-100">{editing ? "Edit health tip" : "Add a health tip"}</h2>
          <TipForm key={editing?.id || "new-tip"} initial={editing} categories={categories} onSave={save} onCancel={() => setEditing(null)} busy={busy} />
          <div className="mt-6 border-t border-slate-800 pt-5">
            <h3 className="font-semibold text-slate-100">Other admin records</h3>
            <p className="mt-1 text-sm text-slate-400">Manage the existing student directory from its admin view.</p>
            <Button as={Link} to="/students" variant="outline" className="mt-4">Open student records</Button>
          </div>
        </Card>
        <Card>
          <div className="mb-4"><h2 className="text-xl font-bold text-slate-100">Published advice</h2><p className="mt-1 text-sm text-slate-400">{tips.length} tips</p></div>
          {tips.length === 0 ? <p className="rounded-xl border border-dashed border-slate-700 p-5 text-center text-sm text-slate-400">No health tips found.</p> : (
            <ul className="divide-y divide-slate-800">
              {tips.map((tip) => (
                <li key={tip.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-100">{tip.tip_title}</p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-500">{tip.category_name || "All categories"}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{tip.tip_text}</p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button variant="outline" className="min-h-9 px-3" onClick={() => setEditing(tip)}>Edit</Button>
                      <Button variant="ghost" className="min-h-9 px-3" onClick={() => remove(tip.id)}>Delete</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </Container>
  );
}
