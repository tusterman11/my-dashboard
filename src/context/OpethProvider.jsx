import { useEffect, useState } from 'react';
import { initialOpeth } from '../data/opeth.js';
import { OpethContext } from './OpethContext';

const STORAGE_KEY = 'my-dashboard:opeth';

function loadOpeth() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) return initialOpeth;

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialOpeth;
  } catch {
    return initialOpeth;
  }
}

function OpethProvider({ children }) {
  const [opeth, setOpeth] = useState(loadOpeth);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(opeth));
  }, [opeth]);

  function addOpeth(newOpeth) {
    setOpeth((currentOpeth) => [...currentOpeth, newOpeth]);
  }

  function resetOpeth() {
    setOpeth(initialOpeth);
  }

  const value = { opeth, addOpeth, resetOpeth };

  return <OpethContext value={value}>{children}</OpethContext>;
}

export default OpethProvider;
