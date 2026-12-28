import { useState, useRef, useEffect } from 'react';

async function fetchHindiSuggestions(word) {
  if (!word || !/^[a-zA-Z]+$/.test(word)) return [];
  try {
    const url = `https://inputtools.google.com/request?itc=hi-t-i0-und&num=5&cp=0&cs=1&ie=utf-8&oe=utf-8&text=${encodeURIComponent(
      word
    )}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    if (data?.[0] === 'SUCCESS' && Array.isArray(data?.[1]?.[0]?.[1])) {
      return data[1][0][1];
    }
    return [];
  } catch {
    return [];
  }
}

/**
 * Reusable Input / Textarea with built-in Hinglish (English -> Hindi) transliteration.
 * Press Space/Enter to auto-convert the last English word to Hindi, or tap a suggestion pill.
 */
export default function HindiInput({
  value = '',
  onChange,
  placeholder = '',
  className = '',
  as = 'input',
  rows = 2,
  required = false,
  defaultHindi = true,
  label = '',
}) {
  const [hindiMode, setHindiMode] = useState(defaultHindi);
  const [suggestions, setSuggestions] = useState([]);
  const [activeWord, setActiveWord] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const getLastWord = (text) => {
    const match = String(text || '').match(/([a-zA-Z]+)$/);
    return match ? match[1] : '';
  };

  const emitChange = (nextVal) => {
    onChange({ target: { value: nextVal } });
  };

  const handleTextChange = (e) => {
    const nextVal = e.target.value;
    emitChange(nextVal);

    if (!hindiMode) {
      setSuggestions([]);
      setActiveWord('');
      return;
    }

    const lastWord = getLastWord(nextVal);
    if (!lastWord) {
      setSuggestions([]);
      setActiveWord('');
      return;
    }

    setActiveWord(lastWord);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      const list = await fetchHindiSuggestions(lastWord);
      setSuggestions(list);
    }, 180);
  };

  const applySuggestion = (hindiWord, appendSpace = false) => {
    const current = String(value || '');
    const nextVal = current.replace(/([a-zA-Z]+)$/, hindiWord) + (appendSpace ? ' ' : '');
    emitChange(nextVal);
    setSuggestions([]);
    setActiveWord('');
  };

  const handleKeyDown = async (e) => {
    if (!hindiMode) return;
    if (e.key === ' ' || e.key === 'Enter') {
      const lastWord = getLastWord(value);
      if (lastWord) {
        e.preventDefault();
        let chosen = suggestions[0];
        if (!chosen || activeWord !== lastWord) {
          const list = await fetchHindiSuggestions(lastWord);
          chosen = list[0];
        }
        if (chosen) {
          applySuggestion(chosen, e.key === ' ');
        } else {
          emitChange(String(value || '') + (e.key === ' ' ? ' ' : '\n'));
        }
      }
    }
  };

  const Tag = as === 'textarea' ? 'textarea' : 'input';

  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs font-bold text-[#1E2952]">{label}</label>
          <button
            type="button"
            onClick={() => {
              setHindiMode((prev) => !prev);
              setSuggestions([]);
            }}
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition border ${
              hindiMode
                ? 'bg-[#7C1D1D] text-[#F6D57A] border-[#7C1D1D]'
                : 'bg-gray-100 text-gray-600 border-gray-300'
            }`}
            title="हिंदी / English टाइपिंग बदलें"
          >
            {hindiMode ? 'हिं चालू' : 'EN मोड'}
          </button>
        </div>
      )}

      <div className="relative">
        <Tag
          value={value}
          onChange={handleTextChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          required={required}
          rows={as === 'textarea' ? rows : undefined}
          className={`${className} ${!label ? 'pr-14' : ''}`}
        />
        {!label && (
          <button
            type="button"
            onClick={() => {
              setHindiMode((prev) => !prev);
              setSuggestions([]);
            }}
            className={`absolute right-1.5 ${
              as === 'textarea' ? 'top-1.5' : 'top-1/2 -translate-y-1/2'
            } px-1.5 py-0.5 rounded text-[10px] font-bold border ${
              hindiMode
                ? 'bg-[#7C1D1D] text-[#F6D57A] border-[#7C1D1D]'
                : 'bg-gray-100 text-gray-600 border-gray-300'
            }`}
            title="हिंदी / English टाइपिंग बदलें"
          >
            {hindiMode ? 'हिं' : 'EN'}
          </button>
        )}
      </div>

      {/* Clickable Hindi Suggestion Pills */}
      {hindiMode && suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => applySuggestion(s, true)}
              className="px-2.5 py-0.5 rounded-full bg-[#FFF3DB] hover:bg-[#D49B27] text-[#1E2952] border border-[#D49B27]/50 text-xs font-bold transition"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
