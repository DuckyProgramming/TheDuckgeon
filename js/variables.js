types={
    combatant:[
        {name:`George`,moniker:`The Agent`,life:80},
    ],room:[
        {
            name:`Entry`,
            action:{name:`Leave`,cost:1},
        },
    ],card:[
        /*
        list:
        -1: nonlisted
        0: colorless/item
        1+: player
        */
        {
            name:`Strike`,list:-1,
            effect:[5],attack:1,cost:1,target:[2,0,1],
        },{
            name:`Defend`,list:-1,
            effect:[5],attack:1,cost:1,target:[0],
        },{
            name:`Step`,list:-1,
            effect:[],attack:1,cost:1,target:[1,1,1],
        },
    ],item:[
    ],
}
export var graphics={main:0}
export var constants={trig:[[],[]],init:false}
export var inputs={mouse:{base:{x:0,y:0},rel:{x:0,y:0},previous:{base:{x:0,y:0},rel:{x:0,y:0}}}}