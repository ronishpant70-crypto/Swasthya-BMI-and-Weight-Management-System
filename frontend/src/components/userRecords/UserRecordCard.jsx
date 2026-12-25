import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
export default function UserRecordCard({ userRecord, canManage, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <Card>
      <p className="text-lg font-semibold text-slate-100">{userRecord.name}</p>
      <p className="text-slate-300">Plan: {userRecord.plan}</p>
      {canManage && (
        <div className="mt-4 flex flex-wrap gap-2">
          {confirming ? (
            <>
              <Button variant="danger" onClick={() => onDelete(userRecord)}>
                Yes, delete
              </Button>
              <Button variant="outline" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => onEdit(userRecord)}>
                Edit
              </Button>
              <Button variant="ghost" onClick={() => setConfirming(true)}>
                Delete
              </Button>
            </>
          )}
        </div>
      )}
    </Card>
  );
}
