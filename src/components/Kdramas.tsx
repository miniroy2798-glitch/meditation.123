import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { kdramas as initialKdramas } from '../data';
import { Tv, Plus, Pencil, Trash2, Save, X, Sparkles } from 'lucide-react';
import { Drama } from '../types';
import { PasswordVerifyModal } from './PasswordVerifyModal';

export function Kdramas() {
  const [dramas, setDramas] = useState<Drama[]>([]);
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
  const [addStatus, setAddStatus] = useState('Completed');
  const [addNote, setAddNote] = useState('');

  // Form states for editing
  const [editTitle, setEditTitle] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [editNote, setEditNote] = useState('');

  // Load from LocalStorage or fallback
  useEffect(() => {
    const saved = localStorage.getItem('app_kdramas_v3');
    let loadedItems: Drama[] = [];
    if (saved) {
      try {
        loadedItems = JSON.parse(saved);
      } catch (e) {
        loadedItems = initialKdramas;
      }
    } else {
      loadedItems = initialKdramas;
    }
    setDramas(loadedItems);
  }, []);

  // Save to LocalStorage
  const saveToStorage = (updatedList: Drama[]) => {
    setDramas(updatedList);
    localStorage.setItem('app_kdramas_v3', JSON.stringify(updatedList));
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addTitle.trim()) return;

    const newDrama: Drama = {
      id: Date.now().toString(),
      title: addTitle.trim(),
      status: addStatus,
      note: addNote.trim() || undefined
    };

    const updated = [newDrama, ...dramas];
    saveToStorage(updated);

    // Reset Form
    setAddTitle('');
    setAddStatus('Completed');
    setAddNote('');
    setIsAdding(false);
  };

  const startEdit = (drama: Drama) => {
    setEditingId(drama.id);
    setEditTitle(drama.title);
    setEditStatus(drama.status || 'Completed');
    setEditNote(drama.note || '');
  };

  const handleEditSubmit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    const updated = dramas.map(item => {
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
    const updated = dramas.filter(d => d.id !== id);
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
            <Tv className="w-8 h-8 text-rosewood" />
            <h2 className="text-3xl font-bold tracking-tight text-white">K-Drama Archive</h2>
          </div>
          <p className="text-zinc-400">Shows that ruined my sleep schedule and raised my standards.</p>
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
                  "Authenticate to Add Show",
                  "Verify password to add a new K-Drama"
                );
              }
            }}
            className="bg-rosewood hover:bg-rosewood-dark text-white font-medium px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow active:scale-95 text-sm"
          >
            {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {isAdding ? 'Cancel' : 'Add Show'}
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
              Add a New K-Drama
            </h3>
            
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Title</label>
                <input
                  type="text"
                  required
                  value={addTitle}
                  onChange={e => setAddTitle(e.target.value)}
                  placeholder="e.g. Descendants of the Sun"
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
                  <option value="Completed">Completed</option>
                  <option value="Watching">Watching</option>
                  <option value="Incompleted">Incompleted</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Notes / Thoughts</label>
                <input
                  type="text"
                  value={addNote}
                  onChange={e => setAddNote(e.target.value)}
                  placeholder="e.g. Best chemistry ever!"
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
                  Save to Archive
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        <AnimatePresence initial={false}>
          {dramas.map((drama) => (
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.2 }}
              key={drama.id} 
              className="p-5 rounded-xl border bg-zinc-900 shadow-sm flex flex-col justify-between gap-4 group transition-all duration-200 border-zinc-800 hover:bg-zinc-800/20"
            >
              {editingId === drama.id ? (
                /* Editing Mode Form */
                <form onSubmit={(e) => handleEditSubmit(e, drama.id)} className="w-full space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase">Title</label>
                      <input
                        type="text"
                        required
                        value={editTitle}
                        onChange={e => setEditTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-700 focus:outline-none focus:border-rosewood bg-zinc-950 text-sm"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase">Status</label>
                      <select
                        value={editStatus}
                        onChange={e => setEditStatus(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-700 focus:outline-none focus:border-rosewood bg-zinc-950 text-sm"
                      >
                        <option value="Completed">Completed</option>
                        <option value="Watching">Watching</option>
                        <option value="Incompleted">Incompleted</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase">Notes / Thoughts</label>
                      <input
                        type="text"
                        value={editNote}
                        onChange={e => setEditNote(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-700 focus:outline-none focus:border-rosewood bg-zinc-950 text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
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
                        <h3 className="text-lg font-semibold text-zinc-100 leading-tight">{drama.title}</h3>
                        {drama.status && (
                          <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                            drama.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                            drama.status === 'Watching' ? 'bg-blue-100 text-blue-700' :
                            'bg-zinc-800 text-zinc-300'
                          }`}>
                            {drama.status}
                          </span>
                        )}
                      </div>
                      {drama.note && <p className="text-sm text-zinc-400 italic">"{drama.note}"</p>}
                    </div>
                  </div>

                  {/* Actions (visible on hover and always on mobile) */}
                  {deletingId === drama.id ? (
                    <div className="flex items-center space-x-1.5 shrink-0 bg-zinc-800 px-2 py-1 rounded-lg border border-zinc-700">
                      <span className="text-[10px] font-bold text-red-600">Delete?</span>
                      <button
                        onClick={() => {
                          handleDelete(drama.id);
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
                          () => startEdit(drama),
                          "Authenticate to Edit",
                          `Verify password to edit "${drama.title}"`
                        )}
                        className="p-1.5 text-zinc-400 hover:text-rosewood-dark hover:bg-zinc-800 rounded-lg transition-colors"
                        title="Edit Drama"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => executeSecuredAction(
                          () => setDeletingId(drama.id),
                          "Authenticate to Delete",
                          `Verify password to delete "${drama.title}"`
                        )}
                        className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-zinc-800 rounded-lg transition-colors"
                        title="Delete Drama"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {dramas.length === 0 && (
          <div className="text-center text-zinc-400 py-16 border-2 border-dashed border-zinc-700 rounded-2xl bg-zinc-900 italic">
            Your archive is empty. Add your favorite shows above!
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
