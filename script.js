const drawing = document.getElementById('circuitDrawing');
const emptyState = document.getElementById('emptyState');
const propertyBody = document.getElementById('propertyBody');
const selectedType = document.getElementById('selectedType');
const statusBox = document.getElementById('status');
let components = [];
let selectedId = null;
let nextId = 1;
const defaults = {
  source: {label:'V1', value:12, unit:'V', x:110, y:180},
  resistor: {label:'R1', value:4, unit:'Ω', x:300, y:110},
  load: {label:'RL', value:8, unit:'Ω', x:520, y:180}
};
function addComponent(type, x, y) {
  const d = defaults[type]; if(!d) return;
  const c = {id:nextId++, type, label:d.label, value:d.value, unit:d.unit, x:x ?? d.x, y:y ?? d.y};
  components.push(c); selectedId=c.id; render(); renderProperties();
}
function render() {
  drawing.innerHTML='';
  emptyState.classList.toggle('hidden', components.length>0);
  // Sample circuit wires are drawn behind the components.
  if(components.some(c=>c.sample)) {
    drawing.innerHTML += `<path class="wire-line" d="M105 180 H245 M355 180 H650 V300 H105 V180"/>`;
  }
  components.forEach(c=>{
    const isSource=c.type==='source', isLoad=c.type==='load';
    const shape = isSource
      ? `<circle class="body" cx="${c.x}" cy="${c.y}" r="25"/><path d="M${c.x-9} ${c.y}h18 M${c.x} ${c.y-9}v18" stroke="#149bb0" stroke-width="2.5"/><text x="${c.x}" y="${c.y+43}" text-anchor="middle">${c.label} · ${c.value}${c.unit}</text>`
      : `<rect class="body" x="${c.x-42}" y="${c.y-17}" width="84" height="34" rx="7"/><path d="M${c.x-26} ${c.y}l9 -9 12 18 12 -18 12 18 9 -9" fill="none" stroke="${isLoad?'#dc9147':'#8066df'}" stroke-width="2.5"/><text x="${c.x}" y="${c.y+39}" text-anchor="middle">${c.label} · ${c.value}${c.unit}</text>`;
    drawing.innerHTML += `<g class="component-shape ${selectedId===c.id?'selected':''}" data-id="${c.id}">${shape}<circle class="terminal" data-terminal="${c.id}-a" cx="${c.x-(isSource?25:42)}" cy="${c.y}" r="5"/><circle class="terminal" data-terminal="${c.id}-b" cx="${c.x+(isSource?25:42)}" cy="${c.y}" r="5"/></g>`;
  });
  drawing.querySelectorAll('.component-shape').forEach(el=>el.addEventListener('click',e=>{
    if(e.target.classList.contains('terminal')) return;
    selectedId=Number(el.dataset.id); render(); renderProperties();
  }));
}
function renderProperties() {
  const c=components.find(x=>x.id===selectedId);
  if(!c){selectedType.textContent='NO SELECTION';propertyBody.innerHTML='<div class="property-empty"><div>⌖</div><b>Select a component</b><span>Component settings will appear here.</span></div>';return;}
  selectedType.textContent=c.type.toUpperCase();
  propertyBody.innerHTML=`<label class="field"><span>Component name</span><input id="propLabel" value="${c.label}" maxlength="8"></label>
  <label class="field"><span>Value (${c.unit})</span><input id="propValue" type="number" min="0.01" step="any" value="${c.value}"></label>
  <button id="deleteComponent" class="danger-btn">Delete component</button>`;
  document.getElementById('propLabel').addEventListener('input',e=>{c.label=e.target.value;render();});
  document.getElementById('propValue').addEventListener('input',e=>{const v=Number(e.target.value);if(v>0){c.value=v;render();}});
  document.getElementById('deleteComponent').addEventListener('click',()=>{components=components.filter(x=>x.id!==selectedId);selectedId=null;render();renderProperties();});
}
function loadSample(){
  components=[
    {id:1,type:'source',label:'V1',value:12,unit:'V',x:105,y:180,sample:true},
    {id:2,type:'resistor',label:'R1',value:4,unit:'Ω',x:300,y:180,sample:true},
    {id:3,type:'resistor',label:'R2',value:6,unit:'Ω',x:480,y:180,sample:true},
    {id:4,type:'load',label:'RL',value:8,unit:'Ω',x:650,y:180,sample:true}
  ];
  nextId=5;selectedId=4;render();renderProperties();
  statusBox.textContent='Sample loaded: a 12 V source, 4 Ω series resistor, 6 Ω shunt resistor and 8 Ω load. The analysis panel uses the voltage-divider example shown in the lab guide.';
}
function runAnalysis(){
  const source=components.find(c=>c.type==='source');
  const resistors=components.filter(c=>c.type==='resistor');
  const load=components.find(c=>c.type==='load');
  if(!source||resistors.length<2||!load){
    statusBox.textContent='For the built-in calculation, load the sample circuit or add one voltage source, two resistors and one load resistor. The free-form canvas is currently a visual builder.';
    return;
  }
  // Reference sample topology: R1 in series with (R2 || RL).
  const r1=resistors[0].value, r2=resistors[1].value, rl=load.value, vs=source.value;
  const vth=vs*r2/(r1+r2), rth=(r1*r2)/(r1+r2);
  const il=vth/(rth+rl), vl=il*rl;
  document.getElementById('vthOut').textContent=vth.toFixed(3)+' V';
  document.getElementById('rthOut').textContent=rth.toFixed(3)+' Ω';
  document.getElementById('ilOut').textContent=il.toFixed(4)+' A';
  document.getElementById('vlOut').textContent=vl.toFixed(3)+' V';
  statusBox.textContent=`Analysis complete for the sample topology: Vth = ${vth.toFixed(3)} V, Rth = ${rth.toFixed(3)} Ω, IL = ${il.toFixed(4)} A and VL = ${vl.toFixed(3)} V.`;
}
document.querySelectorAll('[data-add]').forEach(btn=>btn.addEventListener('click',()=>addComponent(btn.dataset.add)));
document.getElementById('sampleBtn').addEventListener('click',loadSample);
document.getElementById('emptySample').addEventListener('click',loadSample);
document.getElementById('clearBtn').addEventListener('click',()=>{components=[];selectedId=null;render();renderProperties();statusBox.textContent='Workspace cleared.';});
document.getElementById('runBtn').addEventListener('click',runAnalysis);
document.getElementById('resetBtn').addEventListener('click',loadSample);
loadSample();
