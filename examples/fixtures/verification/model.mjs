// Synthetic, isolated teaching fixture. Not live TaskFlow and no external APIs.
export function createFilterModel(rows) {
  let state = { applied: 'all', draft: 'all', open: false, page: 1, date: 'December', revenue: 12000, totalUsers: 318 };
  const filtered = () => rows.filter(r => state.applied === 'all' || r.segment === state.applied);
  return {
    showPanel(){state.open = true; state.draft = state.applied;},
    selectDraft(segment){state.draft = segment; state.applied = segment;},
    apply(){state.applied = state.draft; state.page=1; state.open=true; state.revenue=filtered().length*100;},
    cancel(){state.draft = state.applied; state.open=true;},
    chartSelect(segment){state.applied=segment; state.page=1;},
    clear(){state.applied='all';state.draft='all';state.page=1;state.date='January';},
    get(){return {...state, records: filtered().length, signupMetric: filtered().length, chartCount: rows.length};}
  };
}
