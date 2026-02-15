import { useState, useCallback, useEffect } from 'react';
import { loadState, saveState } from '../utils/storage';

const EMPTY_STATE = {
  proposals: [],
  nextId: 1,
};

export function useProposals() {
  const [state, setState] = useState(() => loadState() || EMPTY_STATE);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const addProposal = useCallback((proposal) => {
    setState((prev) => ({
      ...prev,
      proposals: [
        ...prev.proposals,
        { ...proposal, id: prev.nextId, createdAt: new Date().toISOString() },
      ],
      nextId: prev.nextId + 1,
    }));
  }, []);

  const updateProposal = useCallback((id, updates) => {
    setState((prev) => ({
      ...prev,
      proposals: prev.proposals.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      ),
    }));
  }, []);

  const deleteProposal = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      proposals: prev.proposals.filter((p) => p.id !== id),
    }));
  }, []);

  return {
    proposals: state.proposals,
    addProposal,
    updateProposal,
    deleteProposal,
  };
}
