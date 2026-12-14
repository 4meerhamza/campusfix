import IssueForm from "@/components/IssueForm";

export default function NewIssuePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Report a campus issue</h1>
        <p className="text-sm text-slate-400">Describe the problem so the right team can act on it quickly.</p>
      </div>
      <IssueForm />
    </div>
  );
}
