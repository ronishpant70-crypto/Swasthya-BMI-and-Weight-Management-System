import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import { createGoal, deleteGoal, getGoals, updateGoal } from "../api/goal";
import { createWeight, deleteWeight, getWeights, updateWeight } from "../api/weight";
import { useAuth } from "../context/useAuth";

const dateToday = () => new Date().toISOString().slice(0, 10);
const dateValue = (value) => (value ? String(value).slice(0, 10) : "");

function WeightForm({ initial, heightCm, onSave, onCancel, busy }) {
  const [weight, setWeight] = useState(initial?.weight_kg ?? "");
  const [date, setDate] = useState(dateValue(initial?.record_date) || dateToday());
  const [note, setNote] = useState(initial?.note ?? "");
  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ weight_kg: weight, height_cm: heightCm, record_date: date, note });
      }}
    >
      <Input id="weight-kg" label="Weight (kg)" type="number" min="20" max="400" step="0.1" required value={weight} onChange={(event) => setWeight(event.target.value)} />
      <Input id="weight-date" label="Recorded on" type="date" required value={date} onChange={(event) => setDate(event.target.value)} />
      <div className="sm:col-span-2">
        <Input id="weight-note" label="Note (optional)" maxLength={255} placeholder="How are you feeling today?" value={note} onChange={(event) => setNote(event.target.value)} />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <Button type="submit" disabled={busy}>{busy ? "Saving..." : initial ? "Save changes" : "Add weigh-in"}</Button>
        {initial && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}

function GoalForm({ initial, onSave, onCancel, busy }) {
  const [weight, setWeight] = useState(initial?.target_weight_kg ?? "");
  const [start, setStart] = useState(dateValue(initial?.start_date) || dateToday());
  const [target, setTarget] = useState(dateValue(initial?.target_date));
  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ target_weight_kg: weight, start_date: start, target_date: target || null });
      }}
    >
      <Input id="target-weight" label="Target weight (kg)" type="number" min="20" max="400" step="0.1" required value={weight} onChange={(event) => setWeight(event.target.value)} />
      <Input id="goal-start" label="Start date" type="date" required value={start} onChange={(event) => setStart(event.target.value)} />
      <Input id="goal-target" label="Target date (optional)" type="date" value={target} onChange={(event) => setTarget(event.target.value)} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <Button type="submit" disabled={busy}>{busy ? "Saving..." : initial ? "Save changes" : "Set goal"}</Button>
        {initial && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}

export default function Progress() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editingRecord, setEditingRecord] = useState(null);
  const [editingGoal, setEditingGoal] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([getWeights(), getGoals()])
      .then(([weightData, goalData]) => {
        if (!ignore) {
          setRecords(weightData.records || []);
          setGoals(goalData.goals || []);
        }
      })
      .catch((loadError) => { if (!ignore) setError(loadError.message); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, []);

  async function saveRecord(data) {
    setBusy(true); setError(""); setNotice("");
    try {
      if (editingRecord) {
        const result = await updateWeight(editingRecord.id, data);
        setRecords((current) => current.map((item) => item.id === result.record.id ? result.record : item));
        setNotice("Weigh-in updated.");
      } else {
        const result = await createWeight(data);
        setRecords((current) => [result.record, ...current]);
        setNotice("Weigh-in saved.");
      }
      setEditingRecord(null);
    } catch (saveError) { setError(saveError.message); }
    finally { setBusy(false); }
  }

  async function saveGoal(data) {
    setBusy(true); setError(""); setNotice("");
    try {
      if (editingGoal) {
        const result = await updateGoal(editingGoal.id, data);
        setGoals((current) => current.map((item) => item.id === result.goal.id ? result.goal : item));
        setNotice("Goal updated.");
      } else {
        const result = await createGoal(data);
        setGoals((current) => [result.goal, ...current]);
        setNotice("Goal saved.");
      }
      setEditingGoal(null);
    } catch (saveError) { setError(saveError.message); }
    finally { setBusy(false); }
  }

  async function removeRecord(id) {
    if (!window.confirm("Delete this weigh-in?")) return;
    try {
      await deleteWeight(id);
      setRecords((current) => current.filter((item) => item.id !== id));
      setNotice("Weigh-in deleted."); setError("");
    } catch (deleteError) { setError(deleteError.message); }
  }

  async function removeGoal(id) {
    if (!window.confirm("Delete this weight goal?")) return;
    try {
      await deleteGoal(id);
      setGoals((current) => current.filter((item) => item.id !== id));
      setNotice("Goal deleted."); setError("");
    } catch (deleteError) { setError(deleteError.message); }
  }

  return (
    <Container className="py-8 sm:py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-500">Your health record</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">Weight progress</h1>
      <p className="mt-2 max-w-2xl text-slate-300">Log your weigh-ins and keep a clear target in view. Your records are private to your account.</p>
      <div className="mt-6 flex flex-col gap-3">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>
      </div>
      {!user?.height_cm && <div className="mt-4"><Alert>BMI needs your height. Add it to your <Link className="font-semibold underline" to="/profile">profile</Link> before saving a weigh-in.</Alert></div>}

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <div className="mb-5 flex items-start justify-between gap-4">
            <div><h2 className="text-xl font-bold text-slate-100">Weight log</h2><p className="mt-1 text-sm text-slate-400">Your latest measurements and BMI.</p></div>
            {records.length > 0 && <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-500">{records.length} entries</span>}
          </div>
          <div className="mb-6 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <h3 className="mb-4 font-semibold text-slate-100">{editingRecord ? "Edit weigh-in" : "Add weigh-in"}</h3>
            <WeightForm initial={editingRecord} heightCm={user?.height_cm} onSave={saveRecord} onCancel={() => setEditingRecord(null)} busy={busy} />
          </div>
          {loading ? <p className="text-sm text-slate-400">Loading your records...</p> : records.length === 0 ? <p className="rounded-xl border border-dashed border-slate-700 p-5 text-center text-sm text-slate-400">Your first weigh-in will appear here.</p> : (
            <ul className="divide-y divide-slate-800">
              {records.map((record) => (
                <li key={record.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-100">{Number(record.weight_kg).toFixed(1)} kg <span className="font-normal text-slate-400">· BMI {Number(record.bmi_value).toFixed(1)}</span></p>
                    <p className="mt-1 text-sm text-slate-400">{dateValue(record.record_date)}{record.category_name ? ` · ${record.category_name}` : ""}{record.note ? ` · ${record.note}` : ""}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="min-h-9 px-3" onClick={() => setEditingRecord(record)}>Edit</Button>
                    <Button variant="ghost" className="min-h-9 px-3" onClick={() => removeRecord(record.id)}>Delete</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <div className="mb-5"><h2 className="text-xl font-bold text-slate-100">Weight goals</h2><p className="mt-1 text-sm text-slate-400">Set a target and revise it as your plan changes.</p></div>
          <div className="mb-6 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <h3 className="mb-4 font-semibold text-slate-100">{editingGoal ? "Edit goal" : "Set a goal"}</h3>
            <GoalForm initial={editingGoal} onSave={saveGoal} onCancel={() => setEditingGoal(null)} busy={busy} />
          </div>
          {loading ? <p className="text-sm text-slate-400">Loading your goals...</p> : goals.length === 0 ? <p className="rounded-xl border border-dashed border-slate-700 p-5 text-center text-sm text-slate-400">Your active goals will appear here.</p> : (
            <ul className="divide-y divide-slate-800">
              {goals.map((goal) => (
                <li key={goal.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-100">Target: {Number(goal.target_weight_kg).toFixed(1)} kg</p>
                    <p className="mt-1 text-sm text-slate-400">From {dateValue(goal.start_date)}{goal.target_date ? ` until ${dateValue(goal.target_date)}` : " · No end date"}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="min-h-9 px-3" onClick={() => setEditingGoal(goal)}>Edit</Button>
                    <Button variant="ghost" className="min-h-9 px-3" onClick={() => removeGoal(goal.id)}>Delete</Button>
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
