import { useState, useRef } from 'react';

function NotesBoard() {
  const [noteText, setNoteText] = useState('');
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState('');
  const [showNotes, setShowNotes] = useState(true);

  const inputRef = useRef(null);

  const handleChange = (e) => {
    setNoteText(e.target.value);
    if (error) {
      setError('');
    }
  };

  const handleAddNote = () => {
    if (noteText.trim() === '') {
      setError('Please type a note first.');
      inputRef.current.focus();
      return;
    }

    setNotes([noteText.trim(), ...notes]);
    setNoteText('');
    setError('');
    inputRef.current.focus();
  };

  const handleClearAll = () => {
    setNotes([]);
    setNoteText('');
    setError('');
    inputRef.current.focus();
  };

  const handleToggleNotes = () => {
    setShowNotes(!showNotes);
  };

  const handleFocusBox = () => {
    inputRef.current.focus();
  };

  const isNearLimit = noteText.length >= 80;

  return (
    <main className="card">
      <div className="input-row">
        <input
          ref={inputRef}
          type="text"
          value={noteText}
          onChange={handleChange}
          placeholder="Type a note here"
          maxLength={100}
          className="note-input"
        />
        <button onClick={handleAddNote} className="btn btn-green">
          Add Note
        </button>
      </div>

      <p className={isNearLimit ? 'char-counter limit-warning' : 'char-counter'}>
        Characters: {noteText.length} / 100
      </p>

      {error && <p className="error-message">{error}</p>}

      <div className="actions-row">
        <button onClick={handleClearAll} className="btn btn-red">
          Clear All
        </button>
        <button onClick={handleToggleNotes} className="btn btn-blue">
          {showNotes ? 'Hide Notes' : 'Show Notes'}
        </button>
        <button onClick={handleFocusBox} className="btn btn-blue">
          Focus Box
        </button>
      </div>

      <p className="total-notes">Total notes: {notes.length}</p>

      {showNotes && (
        <div className="notes-list-area">
          {notes.length === 0 ? (
            <p className="empty-message">
              No notes yet. Add your first note above.
            </p>
          ) : (
            <ol className="notes-list">
              {notes.map((note, index) => (
                <li key={index} className="note-item">
                  {index + 1}. {note}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </main>
  );
}

export default NotesBoard;