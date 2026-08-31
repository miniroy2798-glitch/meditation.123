import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { webtoons as initialWebtoons } from '../data';
import { BookMarked, Plus, Pencil, Trash2, Save, X, Sparkles, GripVertical, ChevronUp, ChevronDown, ArrowUpDown } from 'lucide-react';
import { Webtoon } from '../types';
import { PasswordVerifyModal } from './PasswordVerifyModal';

export function Webtoons() {
  const [items, setItems] = useState<Webtoon[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Authentication states
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);
  const [authTitle, setAuthTitle] = useState('');
  const [authSubtitle, setAuthSubtitle] = useState('');

  const executeSecuredAction = (action: () => void, title: string, subtitle: string) => {
    setPendingAction(() => action);
    setAuthTitle(title);
    setAuthSubtitle(subtitle);
    setIsAuthModalOpen(true);
  };

  // Form states for adding
  const [addTitle, setAddTitle] = useState('');
  const [addStatus, setAddStatus] = useState('Reading');
  const [addNote, setAddNote] = useState('');

  // Form states for editing
  const [editTitle, setEditTitle] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [editNote, setEditNote] = useState('');

  // Load from LocalStorage or fallback
  useEffect(() => {
    const saved = localStorage.getItem('app_webtoons_v3');
    let loadedItems: Webtoon[] = [];
    if (saved) {
      try {
        loadedItems = JSON.parse(saved);
      } catch (e) {
        loadedItems = initialWebtoons;
      }
    } else {
      loadedItems = initialWebtoons;
    }
    setItems(loadedItems);
  }, []);

  // Save to LocalStorage
  const saveToStorage = (updatedList: Webtoon[]) => {
    setItems(updatedList);
    localStorage.setItem('app_webtoons_v3', JSON.stringify(updatedList));
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addTitle.trim()) return;

    const newItem: Webtoon = {
      id: Date.now().toString(),
      title: addTitle.trim(),
      status: addStatus,
      note: addNote.trim() || undefined
    };

    const updated = [newItem, ...items];
    saveToStorage(updated);

    // Reset Form
    setAddTitle('');
    setAddStatus('Reading');
    setAddNote('');
    setIsAdding(false);
  };

  const startEdit = (item: Webtoon) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditStatus(item.status || 'Reading');
    setEditNote(item.note || '');
  };

  const handleEditSubmit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    const updated = items.map(item => {
      if (item.id === id) {
        return {
          ...item,
          title: editTitle.trim(),
          status: editStatus,
          note: editNote.trim() || undefined
        };
      }
      return item;
    });

    saveToStorage(updated);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    const updated = items.filter(item => item.id !== id);
    saveToStorage(updated);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <BookMarked className="w-8 h-8 text-rosewood" />
            <h2 className="text-3xl font-bold tracking-tight text-white">Webtoons & Manhwa</h2>
          </div>
          <p className="text-zinc-400">Current obsessions passing the time.</p>
          <div className="w-16 h-1 bg-rosewood rounded-full"></div>
        </div>

        <div className="flex flex-wrap gap-2 self-start sm:self-center">
          <button
            onClick={() => {
              if (isAdding) {
                setIsAdding(false);
              } else {
                executeSecuredAction(
                  () => {
                    setIsAdding(true);
                  },
                  "Authenticate to Add Webtoon",
                  "Verify password to add a new Webtoon"
                );
              }
            }}
            className="bg-rosewood hover:bg-rosewood-dark text-white font-medium px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow active:scale-95 text-sm"
          >
            {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {isAdding ? 'Cancel' : 'Add Webtoon'}
          </button>
        </div>
      </header>

      {/* Expandable Add Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            className="overflow-hidden bg-zinc-900 border border-zinc-700 rounded-2xl p-6 shadow-sm space-y-4"
          >
            <h3 className="text-lg font-medium text-zinc-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-rosewood" />
              Add a New Webtoon / Manhwa
            </h3>
            
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Title</label>
                <input
                  type="text"
                  required
                  value={addTitle}
                  onChange={e => setAddTitle(e.target.value)}
                  placeholder="e.g. Solo Leveling"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-700 focus:outline-none focus:border-rosewood focus:ring-1 focus:ring-rosewood bg-zinc-950 text-zinc-100 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Status</label>
                <select
                  value={addStatus}
                  onChange={e => setAddStatus(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-700 focus:outline-none focus:border-rosewood focus:ring-1 focus:ring-rosewood bg-zinc-950 text-zinc-100 transition-colors"
                >
                  <option value="Reading">Reading</option>
                  <option value="Completed">Completed</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Notes / Thoughts</label>
                <input
                  type="text"
                  value={addNote}
                  onChange={e => setAddNote(e.target.value)}
                  placeholder="e.g. Epic artwork!"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-700 focus:outline-none focus:border-rosewood focus:ring-1 focus:ring-rosewood bg-zinc-950 text-zinc-100 transition-colors"
                />
              </div>

              <div className="md:col-span-3 flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-xl text-zinc-500 hover:bg-zinc-800 transition-colors text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-rosewood hover:bg-rosewood-dark text-white font-medium px-5 py-2 rounded-xl transition-colors text-sm shadow-sm"
                >
                  Add Webtoon
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <AnimatePresence initial={false}>
            {items.map((webtoon) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={webtoon.id} 
                className="p-5 rounded-xl border bg-zinc-900 shadow-sm flex flex-col justify-between gap-4 group transition-all duration-200 border-zinc-800 hover:bg-zinc-800/20"
              >
                {editingId === webtoon.id ? (
                  /* Editing Mode Form */
                  <form onSubmit={(e) => handleEditSubmit(e, webtoon.id)} className="w-full space-y-4">
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase">Title</label>
                        <input
                          type="text"
                          required
                          value={editTitle}
                          onChange={e => setEditTitle(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg border border-zinc-700 focus:outline-none focus:border-rosewood bg-zinc-950 text-sm"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-zinc-400 uppercase">Status</label>
                          <select
                            value={editStatus}
                            onChange={e => setEditStatus(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg border border-zinc-700 focus:outline-none focus:border-rosewood bg-zinc-950 text-sm"
                          >
                            <option value="Reading">Reading</option>
                            <option value="Completed">Completed</option>
                            <option value="On Hold">On Hold</option>
                          </select>
                        </div>
 
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-zinc-400 uppercase">Note</label>
                          <input
                            type="text"
                            value={editNote}
                            onChange={e => setEditNote(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg border border-zinc-700 focus:outline-none focus:border-rosewood bg-zinc-950 text-sm"
                          />
                        </div>
                      </div>
                    </div>
 
                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="p-1.5 text-zinc-400 hover:text-zinc-400 hover:bg-zinc-800 rounded-lg transition-colors"
                        title="Cancel"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-rosewood hover:bg-rosewood-dark text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Save
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Static Display Mode */
                  <div className="flex items-start justify-between w-full gap-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2.5 flex-wrap gap-y-1.5 mb-1.5">
                          <h3 className="text-lg font-semibold text-zinc-100 leading-tight">{webtoon.title}</h3>
                          {webtoon.status && (
                            <span className={`px-2.5 py-0.5 text-[10px] rounded-full font-semibold tracking-wide ${
                              webtoon.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                              webtoon.status === 'Reading' ? 'bg-blue-100 text-blue-700' :
                              'bg-zinc-800 text-zinc-300'
                            }`}>
                              {webtoon.status}
                            </span>
                          )}
                        </div>
                        {webtoon.note && <p className="text-xs text-zinc-500 italic">"{webtoon.note}"</p>}
                      </div>
                    </div>

                    {/* Actions (visible on hover and always on mobile) */}
                    {deletingId === webtoon.id ? (
                        <div className="flex items-center space-x-1.5 shrink-0 bg-zinc-800 px-2 py-1 rounded-lg border border-zinc-700">
                          <span className="text-[10px] font-bold text-red-600">Delete?</span>
                          <button
                            onClick={() => {
                              handleDelete(webtoon.id);
                              setDeletingId(null);
                            }}
                            className="px-1.5 py-0.5 bg-zinc-8000 text-white rounded text-[9px] font-bold hover:bg-red-600 transition-colors"
                          >
                            Yes
                          </button>
                          <button
                            onClick={() => setDeletingId(null)}
                            className="px-1.5 py-0.5 bg-zinc-700 text-zinc-300 rounded text-[9px] font-bold hover:bg-zinc-300 transition-colors"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-1 opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 self-center md:self-start shrink-0">
                          <button
                            onClick={() => executeSecuredAction(
                              () => startEdit(webtoon),
                              "Authenticate to Edit",
                              `Verify password to edit "${webtoon.title}"`
                            )}
                            className="p-1.5 text-zinc-400 hover:text-rosewood-dark hover:bg-zinc-800 rounded-lg transition-colors"
                            title="Edit Webtoon"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => executeSecuredAction(
                              () => setDeletingId(webtoon.id),
                              "Authenticate to Delete",
                              `Verify password to delete "${webtoon.title}"`
                            )}
                            className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-zinc-800 rounded-lg transition-colors"
                            title="Delete Webtoon"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )
                    }
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {items.length === 0 && (
          <div className="text-center text-zinc-400 py-16 border-2 border-dashed border-zinc-700 rounded-2xl bg-zinc-900 italic">
            Your collection is empty. Add your favorite Webtoons above!
          </div>
        )}
      </div>

      <PasswordVerifyModal 
        isOpen={isAuthModalOpen}
        onClose={() => {
          setIsAuthModalOpen(false);
          setPendingAction(null);
        }}
        onSuccess={() => {
          if (pendingAction) {
            pendingAction();
          }
          setIsAuthModalOpen(false);
          setPendingAction(null);
        }}
        title={authTitle}
        subtitle={authSubtitle}
      />
    </motion.div>
  );
}
