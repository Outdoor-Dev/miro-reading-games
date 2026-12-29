// Each instrument uses one of four input patterns. The verb describes
// the physical change on the other side of that particular console.
const actions={
 'Coolant':['PUMP','Turn the valve clockwise to the last slice you need.'],
 'Pressure':['VENT','Tap the last pressure mark you need.'],
 'Power rods':['CHARGE','Tap each rod you need. Tap again to remove it.'],
 'Shield':['STABILIZE','Tap the last shield slice clockwise.'],
 'Life support':['RESTORE','Tap the vents you need to open.'],
 'Pod release':['FREE PILOT','Tap the last lock you need to open.'],
 'Ion engine':['IGNITE','Tap the fuel rods to load them.'],
 'Fuel manifold':['PRIME','Tap the last fuel mark you need.'],
 'Gravity':['GROUND','Set the dial clockwise to the last slice you need.'],
 'Antenna':['TRANSMIT','Tap the signal pads you need.'],
 'Star map':['CHART','Tap the last sector clockwise.'],
 'Launch lock':['UNLOCK','Tap the last connection you need.']
}
export function action(t,type){
 if(t.choices||type==='compare')return
 const a=actions[t.label]
 if(a)return {verb:a[0],help:type==='bundles'?null:'Each mark is one equal part. '+a[1]}
}
