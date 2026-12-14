import { useEffect, useRef, useState } from 'react';

/** Use only browser-declared local voices: never fall back to a remote voice. */
export function Listen({ title, paragraphs, onParagraph }: { title: string; paragraphs: string[]; onParagraph: (index: number | null) => void }) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const generation = useRef(0);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const [error, setError] = useState('');
  const stop = () => { generation.current++; window.speechSynthesis?.cancel(); utterance.current = null; setStatus('idle'); onParagraph(null); };
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const update = () => {
      const local = synth.getVoices().filter(v => v.localService);
      setVoices(local);
      if (!local.length) { generation.current++; synth.cancel(); setStatus('idle'); onParagraph(null); }
    };
    update(); synth.addEventListener('voiceschanged', update);
    return () => { generation.current++; synth.cancel(); onParagraph(null); synth.removeEventListener('voiceschanged', update); };
  }, [title, paragraphs, onParagraph]);
  const toggle = () => {
    if (status === 'playing') { window.speechSynthesis.pause(); setStatus('paused'); }
    else if (status === 'paused') { window.speechSynthesis.resume(); setStatus('playing'); }
    else {
      const token = ++generation.current;
      setError(''); setStatus('playing');
      const pieces = [{ text: title, index: null }, ...paragraphs.map((text, index) => ({ text, index }))].filter(p => p.text.trim());
      const next = (i: number) => {
        if (token !== generation.current) return;
        if (i === pieces.length) { setStatus('idle'); onParagraph(null); return; }
        const piece = pieces[i];
        const u = new SpeechSynthesisUtterance(piece.text);
        u.voice = voices.find(v => v.default) ?? voices[0];
        utterance.current = u;
        u.onstart = () => { if (token === generation.current) onParagraph(piece.index); };
        u.onend = () => next(i + 1);
        u.onerror = () => { if (token === generation.current) { stop(); setError('Listening stopped. You can try again.'); } };
        window.speechSynthesis.speak(u);
      };
      next(0);
    }
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat || e.altKey || e.ctrlKey || e.metaKey || status === 'idle' || (e.target instanceof Element && e.target.closest('button, a, input, textarea, select, [contenteditable]'))) return;
      e.preventDefault(); toggle();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  if (!voices.length) return null;
  return <div className="listen-controls"><button onClick={toggle}>{status === 'idle' ? 'Listen' : status === 'paused' ? 'Resume listening' : 'Pause listening'}</button>{status !== 'idle' ? <button onClick={stop}>Stop listening</button> : null}<span role="status">{error || (status === 'idle' ? 'On this device. Nothing sent.' : status === 'paused' ? 'Paused. Space resumes.' : 'Listening. Space pauses.')}</span></div>;
}
