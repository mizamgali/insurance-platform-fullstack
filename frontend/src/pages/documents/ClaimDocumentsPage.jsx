import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';
import { date } from '../../utils/format';

const initialForm = { claim: '', fileName: '', fileUrl: '', fileType: 'application/pdf' };

export default function ClaimDocumentsPage() {
  const { claimId } = useParams();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ ...initialForm, claim: claimId });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function loadDocuments() {
    try {
      const response = await api.get(`/documents/claim/${claimId}`);
      setItems(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load claim documents');
    }
  }

  useEffect(() => {
    loadDocuments();
  }, [claimId]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      await api.post('/documents', form);
      setSuccess('Document metadata saved successfully.');
      setForm({ ...initialForm, claim: claimId });
      loadDocuments();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save document');
    }
  }

  return (
    <section>
      <PageHeader title="Claim Documents" subtitle="Upload metadata and view documents linked to a claim." />
      {error ? <Alert>{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}
      <div className="grid-2">
        <form className="card form-grid" onSubmit={handleSubmit}>
          <h3>Add Document</h3>
          <label>File name</label>
          <input value={form.fileName} onChange={(e) => setForm({ ...form, fileName: e.target.value })} required />
          <label>File URL</label>
          <input value={form.fileUrl} onChange={(e) => setForm({ ...form, fileUrl: e.target.value })} required />
          <label>File type</label>
          <input value={form.fileType} onChange={(e) => setForm({ ...form, fileType: e.target.value })} />
          <button className="button">Save Document</button>
        </form>

        <div>
          {items.length === 0 ? <EmptyState message="No documents for this claim yet." /> : (
            <div className="stack-gap">
              {items.map((item) => (
                <div key={item._id} className="card">
                  <h3>{item.fileName}</h3>
                  <p className="muted small">{item.fileType} • Uploaded {date(item.createdAt)}</p>
                  <a href={item.fileUrl} target="_blank" rel="noreferrer">Open file</a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
