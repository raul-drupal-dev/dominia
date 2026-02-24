import React, { useState } from "react";

export default function EditSessionModal({ isOpen, onClose, sessionData, onSave }) {
  const [formData, setFormData] = useState(
    sessionData || {
      name: "",
      description: "",
      categoryColor: "Neon Magenta",
      icon: "science",
      tags: ["Physics", "Quantum", "Theory"],
    },
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTagAdd = (tag) => {
    if (tag && !formData.tags.includes(tag)) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, tag] }));
    }
  };

  const handleTagRemove = (tag) => {
    setFormData((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="relative w-full max-w-2xl bg-[#1a0c15] border border-primary shadow-neon rounded-xl overflow-hidden flex flex-col max-h-[90vh]">
        <header className="flex items-center justify-between px-6 py-4 border-b border-primary/20 bg-background-dark/50">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-2xl">edit_note</span>
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">Edit Session Information</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-primary uppercase tracking-wider">Session Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-[#2a1323] border border-[#683156] focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-white placeholder-gray-500 transition-all outline-none"
              placeholder="e.g., Quantum Physics Basics"
              type="text"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-primary uppercase tracking-wider">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-[#2a1323] border border-[#683156] focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-white placeholder-gray-500 transition-all outline-none resize-none"
              rows="3"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-primary uppercase tracking-wider">Category Color</label>
              <div className="relative">
                <select
                  name="categoryColor"
                  value={formData.categoryColor}
                  onChange={handleChange}
                  className="w-full appearance-none bg-[#2a1323] border border-[#683156] focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-white outline-none">
                  <option>Neon Magenta</option>
                  <option>Electric Blue</option>
                  <option>Cyber Lime</option>
                  <option>Atomic Orange</option>
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-primary">expand_more</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-primary uppercase tracking-wider">Session Icon</label>
              <div className="grid grid-cols-5 gap-2 p-2 bg-[#2a1323] border border-[#683156] rounded-lg">
                {["school", "science", "menu_book", "psychology", "auto_awesome"].map((icon) => (
                  <button
                    key={icon}
                    onClick={() => setFormData((prev) => ({ ...prev, icon }))}
                    className={`aspect-square flex items-center justify-center rounded border transition-all text-primary ${
                      formData.icon === icon ? "border-primary bg-primary/20 text-white" : "border-transparent hover:border-primary hover:bg-primary/10"
                    }`}>
                    <span className="material-symbols-outlined">{icon}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-primary uppercase tracking-wider">Tags</label>
            <div className="w-full bg-[#2a1323] border border-[#683156] rounded-lg p-2 flex flex-wrap gap-2 min-h-[50px]">
              {formData.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 bg-primary/20 border border-primary text-white px-2 py-1 rounded text-sm">
                  {tag}
                  <button onClick={() => handleTagRemove(tag)} className="hover:text-white/80">
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              ))}
              <input
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleTagAdd(e.target.value);
                    e.target.value = "";
                  }
                }}
                className="bg-transparent border-none focus:ring-0 text-sm py-1 flex-1 min-w-[100px] text-white"
                placeholder="Add tag..."
                type="text"
              />
            </div>
          </div>
          <div className="space-y-3 bg-black/30 p-4 rounded-lg border border-white/5">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">database</span>
              Technical Metadata
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-400 uppercase">Total Chunks</span>
                <span className="text-xl font-mono text-white">124</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-400 uppercase">Total Tokens</span>
                <span className="text-xl font-mono text-white">42,050</span>
              </div>
            </div>
          </div>
        </div>
        <footer className="p-6 border-t border-primary/20 bg-background-dark/50 flex justify-end gap-4">
          <button onClick={onClose} className="px-6 py-2.5 rounded-lg border border-primary text-primary hover:bg-primary/10 font-bold uppercase tracking-wide transition-all">
            Cancel
          </button>
          <button onClick={handleSave} className="px-6 py-2.5 rounded-lg bg-primary text-white hover:bg-primary/80 font-bold uppercase tracking-wide shadow-neon transition-all">
            Save Changes
          </button>
        </footer>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 blur-[100px] pointer-events-none rounded-full"></div>
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/5 blur-[100px] pointer-events-none rounded-full"></div>
      </div>
    </div>
  );
}
