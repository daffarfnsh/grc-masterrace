function renderLegend() {
  const legendRoot = document.getElementById('legend-root');
  if (!legendRoot) return;

  legendRoot.innerHTML = legendData.map(item => `
    <div class="legend-item">
      <span class="del-tag ${item.type}">${item.label}</span>
      <div class="legend-hover-card" role="tooltip">
        <div class="legend-hover-head">
          <span class="legend-hover-icon" aria-hidden="true"></span>
          <span class="legend-hover-title">${item.label}</span>
        </div>
        <p>${item.description}</p>
      </div>
    </div>
  `).join('');
}

function renderDeliverables(list) {
  if (!list || list.length === 0) {
    return `<span class="del-arrow">→</span><span class="no-del">no deliverables</span>`;
  }
  return `<span class="del-arrow">→</span>` + list.map(d =>
    `<span class="del-tag ${d.type}">${d.label}</span>`
  ).join('');
}

function buildTree(data) {
  return data.map(clause => buildClauseNode(clause)).join('');
}

function buildClauseNode(clause) {
  const clauseBodyId = `cb-${clause.num}`;
  return `
    <div class="clause-block">
      <div class="clause-row" onclick="toggleClause('${clauseBodyId}', this)">
        <i class="clause-arrow">▶</i>
        <span class="clause-label">${clause.num} · ${clause.title}</span>
      </div>
      <div class="clause-children" id="${clauseBodyId}">
        ${buildSubList(clause)}
      </div>
    </div>`;
}

function buildSubList(node) {
  const children = node.subs || node.subsubs || [];
  return children.map((child, index) => buildSubNode(child, index === children.length - 1)).join('');
}

function buildSubNode(sub, isLast) {
  const subId = `sd-${sub.num.replace(/\./g, '-')}`;
  const childBodyId = `sc-${sub.num.replace(/\./g, '-')}`;
  const childHtml = buildSubList(sub);
  return `
    <div class="sub-block${isLast ? ' last' : ''}">
      <div class="sub-row-wrap">
        <div class="sub-row" onclick="toggleSub('${subId}', '${childBodyId}', this)">
          <i class="sub-arrow">▶</i>
          <span class="sub-num">${sub.num}</span>
          <span class="sub-label">${sub.title}</span>
        </div>
        <div class="deliverables-row" id="${subId}">
          ${renderDeliverables(sub.deliverables)}
        </div>
      </div>
      ${childHtml ? `<div class="sub-children" id="${childBodyId}">${childHtml}</div>` : ''}
    </div>`;
}

function toggleClause(id, row) {
  const body = document.getElementById(id);
  const arrow = row.querySelector('.clause-arrow');
  const label = row.querySelector('.clause-label');
  const isOpen = body.classList.toggle('open');
  arrow.classList.toggle('open', isOpen);
  label.classList.toggle('open', isOpen);
  if (!isOpen) {
    body.querySelectorAll('.deliverables-row.open').forEach(el => el.classList.remove('open'));
    body.querySelectorAll('.sub-arrow.open').forEach(el => el.classList.remove('open'));
    body.querySelectorAll('.sub-label.open').forEach(el => el.classList.remove('open'));
  }
}

function toggleSub(deliverablesId, childBodyId, row) {
  const deliverables = document.getElementById(deliverablesId);
  const childBody = document.getElementById(childBodyId);
  const arrow = row.querySelector('.sub-arrow');
  const label = row.querySelector('.sub-label');
  const isOpen = deliverables.classList.toggle('open');
  arrow.classList.toggle('open', isOpen);
  label.classList.toggle('open', isOpen);
  if (childBody) {
    childBody.classList.toggle('open', isOpen);
  }
}

renderLegend();
document.getElementById('clause-root').innerHTML = buildTree(clauseData);
document.getElementById('annex-root').innerHTML = buildTree(annexData);
