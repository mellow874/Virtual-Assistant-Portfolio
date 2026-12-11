import React, { useEffect, useState } from 'react';
import {
  Check,
  Edit3,
  Plus,
  RotateCcw,
  Trash2,
  Wrench,
} from 'lucide-react';
import {
  initialToolsList,
  skillCategories,
  toolCategoryMeta,
  type ToolCategoryKey,
  type ToolItem,
} from '../data/skillsAndTools';
import './SkillsAndTools.css';

const STORAGE_KEY = 'va_portfolio_tools_v1';

const categoryOrder: ToolCategoryKey[] = ['experienced', 'familiar', 'learning'];

export const SkillsAndTools: React.FC = () => {
  const [tools, setTools] = useState<ToolItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ToolItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to default tools list if localStorage is unavailable
    }
    return initialToolsList;
  });

  const [editMode, setEditMode] = useState(false);
  const [newToolName, setNewToolName] = useState('');
  const [newToolCategory, setNewToolCategory] = useState<ToolCategoryKey>('learning');
  const [newToolNote, setNewToolNote] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tools));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [tools]);

  const handleMoveTool = (id: string, nextCategory: ToolCategoryKey) => {
    setTools((prev) =>
      prev.map((tool) =>
        tool.id === id ? { ...tool, category: nextCategory } : tool,
      ),
    );
  };

  const handleRemoveTool = (id: string) => {
    setTools((prev) => prev.filter((tool) => tool.id !== id));
  };

  const handleAddTool = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newToolName.trim();
    if (!trimmed) return;

    const item: ToolItem = {
      id: `custom-${Date.now()}`,
      name: trimmed,
      category: newToolCategory,
      note: newToolNote.trim() || 'Added in interactive tool editor',
    };
    setTools((prev) => [...prev, item]);
    setNewToolName('');
    setNewToolNote('');
  };

  const handleResetTools = () => {
    setTools(initialToolsList);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section id="skills" className="section section--cream">
      <div className="container">
        {/* Skills Section */}
        <div className="section-header">
          <span className="eyebrow">Capabilities</span>
          <h2 className="section-title">Core Skills</h2>
          <p className="section-subtitle">
            Organised honestly by capability area—without arbitrary percentage bars or exaggerated
            proficiency claims.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((group) => (
            <article key={group.id} className="skill-card card">
              <h3>{group.title}</h3>
              <p className="skill-card__desc">{group.description}</p>
              <ul className="skill-card__list">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <Check size={15} aria-hidden="true" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Editable Tools & Technologies Section */}
        <div className="tools-block">
          <div className="tools-block__header">
            <div>
              <span className="eyebrow">
                <Wrench size={14} aria-hidden="true" />
                Tools &amp; Platforms
              </span>
              <h2 className="section-title">Tools and Technologies</h2>
              <p className="section-subtitle">
                Grouped transparently by current comfort level. Use the{' '}
                <strong>Manage Tool Categories</strong> control to recategorise or add tools as your
                experience grows, or edit defaults in <code>src/data/skillsAndTools.ts</code>.
              </p>
            </div>

            <div className="tools-block__controls">
              <button
                type="button"
                className={`btn btn--sm ${editMode ? 'btn--rose' : 'btn--secondary'}`}
                onClick={() => setEditMode((prev) => !prev)}
                aria-pressed={editMode}
              >
                <Edit3 size={14} />
                {editMode ? 'Done Editing Tools' : 'Manage Tool Categories'}
              </button>

              {editMode && (
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={handleResetTools}
                >
                  <RotateCcw size={14} />
                  Reset Defaults
                </button>
              )}
            </div>
          </div>

          {editMode && (
            <form className="tools-add-form card" onSubmit={handleAddTool}>
              <div className="tools-add-form__fields">
                <label className="tools-field">
                  <span>Tool Name</span>
                  <input
                    type="text"
                    placeholder="e.g. Notion or Mailchimp"
                    value={newToolName}
                    onChange={(e) => setNewToolName(e.target.value)}
                    required
                  />
                </label>

                <label className="tools-field">
                  <span>Category</span>
                  <select
                    value={newToolCategory}
                    onChange={(e) => setNewToolCategory(e.target.value as ToolCategoryKey)}
                  >
                    <option value="experienced">Practical Experience</option>
                    <option value="familiar">Familiar With</option>
                    <option value="learning">Currently Learning</option>
                  </select>
                </label>

                <label className="tools-field tools-field--wide">
                  <span>Context Note (Optional)</span>
                  <input
                    type="text"
                    placeholder="Brief description of how you use or are learning it"
                    value={newToolNote}
                    onChange={(e) => setNewToolNote(e.target.value)}
                  />
                </label>
              </div>

              <button type="submit" className="btn btn--primary btn--sm">
                <Plus size={15} />
                Add Tool
              </button>
            </form>
          )}

          <div className="tools-columns">
            {categoryOrder.map((catKey) => {
              const meta = toolCategoryMeta[catKey];
              const items = tools.filter((t) => t.category === catKey);

              return (
                <div key={catKey} className="tools-column card">
                  <div className="tools-column__head">
                    <span
                      className={`status-badge ${
                        catKey === 'experienced'
                          ? 'status-badge--experienced'
                          : catKey === 'familiar'
                            ? 'status-badge--completed'
                            : 'status-badge--development'
                      }`}
                    >
                      {items.length} Tools
                    </span>
                    <h3>{meta.title}</h3>
                    <p>{meta.subtitle}</p>
                  </div>

                  <ul className="tools-list">
                    {items.map((tool) => (
                      <li key={tool.id} className="tool-row">
                        <div className="tool-row__info">
                          <strong>{tool.name}</strong>
                          <small>{tool.note}</small>
                        </div>

                        {editMode && (
                          <div className="tool-row__edit">
                            <select
                              aria-label={`Change category for ${tool.name}`}
                              value={tool.category}
                              onChange={(e) =>
                                handleMoveTool(tool.id, e.target.value as ToolCategoryKey)
                              }
                            >
                              <option value="experienced">Practical Experience</option>
                              <option value="familiar">Familiar With</option>
                              <option value="learning">Currently Learning</option>
                            </select>
                            <button
                              type="button"
                              className="tool-row__remove"
                              aria-label={`Remove ${tool.name}`}
                              onClick={() => handleRemoveTool(tool.id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
