// The words and pictures that teach each tool. In production a tool creator fills these in when publishing.
window.CONTENT = {
  types: {
    'photo-models':   {have:'Camera photos',     get:'Finished edits',  label:'Photo models',    one:'Photo model',    verb:'Edit',         icon:'camera'},
    'photo-presets':  {have:'One edited photo',  get:'A new mood',      label:'Photo presets',   one:'Photo preset',   verb:'Transform',    icon:'photo'},
    'video-presets':  {have:'A few photos',      get:'A short clip',    label:'Video presets',   one:'Video preset',   verb:'Create video', icon:'stack'},
    'video-templates':{have:'A whole shoot',     get:'A video tour',    label:'Video templates', one:'Video template', verb:'Create tour',  icon:'film'}
  },
  // [what it is, how to shoot it] for every slot, in order
  slots: {
    'exterior-lights-out-and-interior-reveal':[['Front of the house','Lots of windows'],['A bedroom','Step back, go wide']],
    'pool-terrace-lifestyle':[['Pool with a path','Room to walk along it'],['Same pool, head on','A second angle']],
    'five-shot-sunlit-architecture-montage':[['The far view','Outside, looking out'],['Windows, up close','One corner of the room'],['Windows, step back','The whole room in view'],['A sunlit room','Light on the floor'],['House and sky','Whole sky in frame']],
    'courtyard-sunrise-and-coastal-rush-montage':[['The backyard','Big sky above'],['The property from above','Drone, tilted down'],['The shoreline','Land and water']],
    'warm-bathroom-shadow-detail-and-reveal':[['A bathroom with a tub','Wide angle']],
    'car-arrival-and-walk-to-door':[['Driveway and front door','Both in one shot']],
    'glass-doors-and-curtains-close':[['A room with sliding doors','Big glass in view']],
    'kitchen-wide-and-detail-burst':[['A kitchen','Window light from the left']],
    'two-angle-interior-detail-montage':[['A living area','Window behind it'],['Same room, turned around','The opposite view']],
    'pool-pullback-and-whip':[['The pool outside','Big open sky']]
  },
  // One photo that works, one that doesn't, and why
  works: {
    'nantucket-summer-hosting':{cue:'A bright room with space for people',good:'media/m14-027.jpg',bad:'media/m20-027.jpg',why:'No room for people'},
    'skyfall':{cue:'A room with a strong window',good:'media/m02-082.jpg',bad:'media/m12-011.jpg',why:'No window light',need:'light'},
    'melt-blue-hour':{cue:'The house by day, sky showing',good:'media/m07-000.jpg',bad:'media/m09-038.jpg',why:'No sky',need:'sky'},
    'melt-descent':{cue:'A full staircase',good:'media/m13-043.jpg',bad:'media/m20-019.jpg',why:'No stairs'},
    'golden-edge':{cue:'Sun coming from one side',good:'media/m05-107.jpg',bad:'media/m18-002.jpg',why:'Flat light',need:'light'},
    'stark-coastal-light':{cue:'A room with sun coming in',good:'media/m06-004.jpg',bad:'media/m12-011.jpg',why:'No sunlight',need:'light'},
    'pink-silk':{cue:'The house with lots of sky',good:'media/m04-004.jpg',bad:'media/m09-038.jpg',why:'No sky',need:'sky'},
    'noir-echo':{cue:'One bold building',good:'media/m09-002.jpg',bad:'media/m14-071.jpg',why:'No building'},
    'melt-construction':{cue:'An unfinished building',good:'media/m17-003.jpg',bad:'media/m03-051.jpg',why:'Already finished'},
    'flash-fire':{cue:'A room with sky in the window',good:'media/cp10-input.jpg',bad:'media/m12-011.jpg',why:'No sky',need:'light'},
    '*':{cue:'Straight from your camera',good:'media/i01-007.webp',bad:'media/m13-026.jpg',why:'Already edited'}
  },
  shots: {
    'evening-rizz':[['Front',0],['Kitchen',1],['Living room',4],['Dining',6],['Bedroom',12],['The grounds',24]],
    'last-light':[['Patio',0],['Kitchen',1],['Pool',5],['Front',11],['Stairs',14],['Living room',15]],
    'vice-city':[['Kitchen',0],['Living room',2],['Front',5],['Dining',7],['Yard',10],['Pool',12]],
    'lumiere':[['Aerial',0],['Living room',2],['Kitchen',3],['Bathroom',4],['Pool',7],['Approach',13]],
    'golden-penthouse':[['Front',0],['Kitchen',1],['Dining',3],['Living room',4],['Deck',5]],
    'pure-allure':[['Porch',0],['Entry',1],['A detail',2],['Front',4],['Living room',7],['Backyard',14]],
    'velvet-living':[['Porch',0],['Living room',2],['Pool',3],['Yard',6],['Bedroom',15],['Bathroom',16]],
    'the-50th-floor':[['Front',0],['Kitchen',1],['Dining',2],['Garden',3],['Living room',5],['Patio',11]],
    'the-one':[['Front',0],['Fireplace',2],['Dining',3],['Living room',6],['Kitchen',8],['Aerial',18]],
    'swift-tour':[['Front',0],['Patio',2],['Living room',4],['Dining',7],['Kitchen',3],['Bedroom',18]]
  },
  tags: {
    'true':['Natural','Bright'],'melt':['Bright','Warm'],'luxe':['Rich','Warm'],'kasl-balanced':['Natural'],'pulse':['Warm','Moody'],'brut':['Crisp'],'folio':['Natural','Crisp'],'editorial-moody':['Moody'],'fuse':['Warm','Crisp'],'iris':['Natural','Bright'],
    'nantucket-summer-hosting':['People','Golden hour'],'skyfall':['Moody','Interior'],'melt-blue-hour':['Twilight','Exterior'],'melt-descent':['People','Interior'],'golden-edge':['Golden hour'],'stark-coastal-light':['Moody','Interior'],'pink-silk':['Twilight','Exterior'],'noir-echo':['Black & white','Exterior'],'melt-construction':['People','Construction'],'flash-fire':['Twilight','Interior'],
    'exterior-lights-out-and-interior-reveal':['Reveal'],'pool-terrace-lifestyle':['People','Pool'],'five-shot-sunlit-architecture-montage':['Montage'],'courtyard-sunrise-and-coastal-rush-montage':['Montage','Time-lapse'],'warm-bathroom-shadow-detail-and-reveal':['Reveal','Interior'],'car-arrival-and-walk-to-door':['People','Arrival'],'glass-doors-and-curtains-close':['Interior'],'kitchen-wide-and-detail-burst':['Montage','Interior'],'two-angle-interior-detail-montage':['Montage','Interior'],'pool-pullback-and-whip':['Pool','Time-lapse'],
    'evening-rizz':['Vertical'],'last-light':['Widescreen'],'vice-city':['Vertical','Fast'],'lumiere':['Widescreen','Luxury'],'golden-penthouse':['Vertical','Luxury'],'pure-allure':['Widescreen','Fast'],'velvet-living':['Widescreen','Relaxed'],'the-50th-floor':['Vertical'],'the-one':['Widescreen','Luxury'],'swift-tour':['Widescreen','Fast']
  },
  // The house you build. Each level is a real frame of AutoHDR's own brand film (seconds into hero.mp4).
  levels: [
    {name:'First Light',at:0,film:.9},{name:'Foundation',at:50,film:1.9},{name:'Frame',at:900,film:3.6},{name:'Glass',at:1850,film:5.2},{name:'Lights On',at:2500,film:6.6},{name:'Landmark',at:3600,film:8.35}
  ],
  // Face-off only compares like with like
  scenes: {
    dusk:['p02-003','p04-004','p07-000','p11-001','p09-031','m05-001','m01-003','p14-001'],
    pool:['m03-028','m03-073','m04-142','m04-156','m07-007','m08-046','m09-002','m06-020'],
    moody:['p01-013','p02-082','p08-016','p06-028','p09-002'],
    front:['m02-001','m03-003','m05-107','m07-002','m11-000','m12-000','m13-002','m14-001','m07-000'],
    kitchen:['m01-010','m03-038','m05-069','m08-022','m11-031','m12-021','m13-026'],
    living:['m01-007','m02-082','m04-025','m08-016','m11-010','m13-013','m14-027','m12-011'],
    bath:['m02-127','m04-084','m06-115','m07-025'],
    bed:['m01-053','m03-051','m04-114','m05-013','m06-067','m08-063','m11-044','m12-065'],
    aerial:['m02-170','m09-001','m09-023','m10-001','m10-002','m10-010'],
    dining:['m01-013','m05-094','m06-004','m11-019','p01-007','p05-094']
  },
  leadShoots: ['post-126','post-096','post-068','post-035','post-176'],
  // Hand-picked openers so the feed starts strong
  lead: ['p02-003','c04','p08-016','p14-001','c01','m09-002','t03','p11-001','m05-001','c02','p18-001','m03-028','t05','p09-002','p04-004','m07-007','p01-013','c03']
};
