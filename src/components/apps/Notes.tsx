import React, { useState, useEffect } from 'react';
import { Save, Trash2, Plus, FileText } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('nexus_notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeNoteId, setActiveNoteId] = useState<string | null>(notes[0]?.id || null);

  useEffect(() => {
    localStorage.setItem('nexus_notes', JSON.stringify(notes));
  }, [notes]);

  const activeNote = notes.find(n => n.id === activeNoteId);

  const createNote = () => {
    const newNote = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Note',
      content: '',
      updatedAt: Date.now()
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n));
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    if (activeNoteId === id) setActiveNoteId(notes[1]?.id || null);
  };

  return (
    <div className="flex h-full bg-[#1a1a1a] text-white overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/10 flex flex-col">
        <div className="p-4 flex items-center justify-between">
          <h2 className="font-bold text-sm uppercase tracking-wider text-white/40">Notes</h2>
          <button onClick={createNote} className="p-1 hover:bg-white/10 rounded transition-colors text-blue-400">
            <Plus className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-2 space-y-1">
          {notes.map(note => (
            <button
              key={note.id}
              onClick={() => setActiveNoteId(note.id)}
              className={`w-full text-left p-3 rounded-lg transition-all ${
                activeNoteId === note.id ? 'bg-blue-600/20 text-blue-400' : 'hover:bg-white/5 text-white/60'
              }`}
            >
              <div className="font-medium text-sm truncate">{note.title || 'Untitled'}</div>
              <div className="text-[10px] opacity-40 mt-1">
                {new Date(note.updatedAt).toLocaleDateString()}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col">
        {activeNote ? (
          <>
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <input 
                type="text" 
                value={activeNote.title}
                onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                className="bg-transparent border-none outline-none text-lg font-bold w-full"
                placeholder="Note Title"
              />
              <button 
                onClick={() => deleteNote(activeNote.id)}
                className="p-2 hover:bg-red-500/20 text-red-500 rounded transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <textarea 
              value={activeNote.content}
              onChange={(e) => updateNote(activeNote.id, { content: e.target.value })}
              className="flex-1 bg-transparent p-6 outline-none resize-none text-sm leading-relaxed text-white/80"
              placeholder="Start writing..."
            />
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-white/20">
            <FileText className="w-16 h-16 mb-4" />
            <span>Select or create a note</span>
          </div>
        )}
      </div>
    </div>
  );
}
