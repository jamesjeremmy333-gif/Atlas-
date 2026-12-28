local A=require("../modules/RBCAdvisor")
local s={preset="blue", round=1, cogs=10}
local function check(kind,want,...)
 local best=A.best(kind,{...},s)
 assert((best and best.name)==want,"Expected "..tostring(want)..", got "..tostring(best and best.name))
end
local tad,buoy,spicy,fuzzy={name="Tadpole"},{name="Buoyant"},{name="Spicy"},{name="Fuzzy"}
check("bee","Tadpole",tad,spicy,buoy)
s.tadpole=10
check("bee","Buoyant",tad,buoy)
s.preset="red"
check("bee","Spicy",tad,spicy,buoy)
s.bees={Spicy=3}
check("bee","Fuzzy",spicy,fuzzy)
s.fuzzy=5
check("bee","Spicy",spicy,fuzzy)
s.buffs={Precision=10}
check("bee","Music",{name="Precise"},{name="Music"})
local credit,attack={name="Credit",cost=4},{name="Hit",description="Bee Attack",cost=9}
check("upgrade","Credit",credit,attack)
s.round=25
check("upgrade","Hit",credit,attack)
s.upgrades={Hit=3}
attack.max=3
check("upgrade",nil,credit,attack)
s.cogs=1
check("upgrade",nil,credit,attack)
local rose,pine={name="Rose",color="red"},{name="Pine",color="blue"}
check("field","Rose",rose,pine)
pine.quest=true
check("field","Pine",rose,pine)
assert(A.phase(5)=="Early" and A.phase(6)=="Mid" and A.phase(15)=="Mid" and A.phase(16)=="Late")
local pop={name="Pop-Up",cost=12,mods={
 {Type="PollenBonus",Value=2,Op="Mul",Params={Tag="Bubble"}},
 {Type="BubbleDurationMultiplier",Value=1.5,Op="Mul"},
 {Type="BeeAttack",Value=3,Op="Add",Params={Color="Blue"}},
 {Type="CogsPerRound",Value=-4,Op="Add"}}}
local multi={name="Multithread",cost=9,mods={{Type="AbilitiesDuringBattle",Value=1,Op="Set"},{Type="CogsPerRound",Value=-1}}}
s={round=4,cogs=20,preset="blue",tadpole=10}
check("upgrade","Multithread",pop,multi)
check("upgrade",nil,pop)
s.round=20
check("upgrade","Pop-Up",pop)
s.preset="red"
s.tadpole=0
check("upgrade",nil,pop)
local cap={name="Expansion",max=100,cost=9,mods={{Type="ContainerSpaceMultiplier",MinValue=1.25,MaxValue=26,Op="Mul"}}}
local empty=A.upgrade(cap,s)
s.fill=1
assert(A.upgrade(cap,s)>empty)
s.upgrades={Expansion=5}
assert(A.upgrade(cap,s)<empty)
print("RBC advisor checks passed")
