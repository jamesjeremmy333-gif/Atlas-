local Advisor = {}
local weights = {
 blue={Tadpole=96,Buoyant=94,Bubble=75,Frosty=65,Bucko=60,Cobalt=65},
 red={Spicy=96,Precise=94,Vector=82,Riley=65,Fire=65,Crimson=70,Demon=55},
}
local support={Digital=98,Fuzzy=83,Bear=85,Music=80,Commander=61,Vicious=65,Tabby=65,Basic=62,Rage=55}
local buffs={Music="Melody",Commander="Focus",Looker="Focus",Precise="Precision",Rage="Rage",Spicy="Flame Heat",Bubble="Blue Boost",Riley="Red Boost"}
local economy={Botnet=true,Credit=true,RAM=true,Subscribe=true,beeBay=true,["Stack Overflow"]=true}
function Advisor.phase(round)
 return round<=5 and "Early" or round<=15 and "Mid" or "Late"
end
-- Estimate the next stack, using neutral values for the first purchase.
local function delta(mod,level,limit)
 local mul=mod.Op=="Mul"
 local function value(n)
  if n==0 then return mul and 1 or 0 end
  if type(mod.Value)=="number" then return mod.Value end
  local lo=mod.MinValue or (mul and 1 or 0)
  return lo+((mod.MaxValue or lo)-lo)*(n-1)/math.max(1,limit-1)
 end
 local before,after=value(level),value(level+1)
 if mul then return math.log(math.max(0.01,after)/math.max(0.01,before)) end
 return after-before
end

function Advisor.upgrade(o,s)
 local name=o.name
 local level=(s.upgrades or {})[name] or 0
 local cost,limit=o.cost or 0,o.max or 1
 local budget=s.cogs or 0
 if cost>budget or level>=limit then return nil end
 local blue=s.preset:lower()=="blue"
 local bees,buffs=s.bees or {},s.buffs or {}
 local round=math.clamp(s.round,1,25)
 local late=round/25
 local remaining=25-round
 local pressure=math.clamp(s.fill or 0,0,1)
 local bubble=(bees.Tadpole or 0)+(s.tadpole or 0)+(bees.Bubble or 0)
 local fire=(bees.Spicy or 0)+(bees.Fire or 0)
 local crit=(buffs.Precision or 0)+(buffs.Focus or 0)
 local attack=(blue and 7 or 12)*(1+late)/(1+0.05*(buffs.Rage or 0))
 local cap=(85+110*pressure)/(1+0.1*((s.upgrades or {}).Expansion or 0))
 local income=math.min(remaining,16)*(budget<12 and 2.4 or 1.5)
 local factors={
  AbilitiesDuringBattle=blue and 155 or 95, RBCAutocomplete=25+30*late,
  RBCSyncronize=16,RBCInvert=4,RBCDDoS=8+math.min(25,(bees.Bomber or 0)*5),
  GooAmount=12,GooConversion=10,BaseProductionRate=10,JumpPower=0.5,
  RBCMultiCore=8*(s.combos or 0),RBCMonetize=income*(s.combos or 0),
  CogsPerRound=income, ContainerSpaceMultiplier=cap, ContainerSpace=cap/math.max(1,s.capacity or 1000000),
  PollenBonus=105, BeeAttack=attack, BeeAttackMultiplier=attack*9,
  CriticalChance=220/(1+crit*0.03), CriticalPower=45+crit*3,
  SuperCritChance=blue and 240 or 400, SuperCritPower=blue and 28 or 55,
  BeeMovespeedMultiplier=44,BeeAbilityRate=120,AbilityDupeChance=180,
  BubbleDurationMultiplier=(blue and 46 or 5)*math.min(1,bubble/4),
  FlameDurationMultiplier=(blue and 5 or 50)*math.min(1,fire/3),
  FlameDamageMultiplier=attack*math.min(6,fire),MarkDurationMultiplier=10+math.min(40,(bees.Vector or 0)*5),
  ImpaleDamageMultiplier=bees.Vicious and attack*5 or 0,
  PollenConversion=30+90*pressure,ConversionAtHive=20,PlayerMovespeed=3,
  RBCQuestRerolls=12+24*late,RBCBeeOptions=remaining*2,RBCUpgradeOptions=remaining*2,
  PlayerAbility=25,BombPower=15,DodgeChance=60*late,
 }
 local total,largest,reason=0,0,"utility"
 local zoneBest,seen=0,false
 for _,mod in ipairs(o.mods or {}) do
  local key,p=mod.Type,mod.Params or {}
  local d=delta(mod,level,limit)
  local weight=factors[key]
  if not weight then continue end
  seen=true
  local gain=d*weight
  if p.Color and p.Color:lower()~=s.preset:lower() then gain*=0.12 end
  if p.Tag=="Red" or p.Tag=="Blue" or p.Tag=="White" then
   if p.Tag:lower()~=s.preset:lower() then gain*=0.12 end
  end
  local required=({Beamstorm="Photon",Fetch="Puppy",Scratch="Tabby",Tornado="Windy",["Duped Ability"]="Digital"})[p.Tag]
  if required and not bees[required] then gain=0 end
  if p.Tag=="Bubble" then gain*=math.min(1.4,0.15+bubble*0.16)
  elseif p.Tag=="Flame" then gain*=math.min(1.4,0.15+fire*0.2) end
  if p.Zone then
   local matching=(s.zones or {})[p.Zone]
   local home=p.Zone==(blue and "Blue Flower Field" or "Mushroom Field")
   gain*=matching and 1.6 or home and (0.8+0.1*math.min(5,(s.fuzzy or 0)+(bees.Fuzzy or 0))) or 0.1
   if math.abs(gain)>math.abs(zoneBest) then zoneBest=gain end
  else total+=gain end
  if math.abs(gain)>largest then largest,reason=math.abs(gain),key end
 end
 total+=zoneBest
 if not seen then
  local text=(o.description or ""):lower()
  total=economy[name] and income*2 or text:find("attack",1,true) and attack*2 or 8
  reason="estimate"
 end
 if name=="Pop-Up" and blue and round<=5 then total-=180 end
 if name=="Outsource" and not bees.Digital then total*=0.25 end
 if name=="Blue Screen" and blue then total+=30 end
 local price=cost*(0.45+math.max(0,12-(budget-cost))/12)*(1-0.6*late)
 return total/(1+0.08*level)-price,reason
end

function Advisor.best(kind, options, state)
 local color=string.lower(state.preset)
 assert(weights[color],"Expected blue or red")
 local round=math.clamp(state.round,1,25)
 local late=(round-1)/24
 local bees,levels,active=state.bees or {},state.upgrades or {},state.buffs or {}
 local tad=math.max(0,state.tadpole or 0)
 local fuzzy=math.max(0,state.fuzzy or 0)
 local best,high=nil,-math.huge
 for _,o in ipairs(options) do
  local name=o.name
  local score=0
  if kind=="bee" then
   score=weights[color][name] or support[name] or (o.color==color and 48 or 22)
   if name=="Vicious" or name=="Rage" then score+=late*(color=="red" and 44 or 32) end
   if name=="Fuzzy" then score/=1+0.5*fuzzy end
   if name=="Tadpole" then score/=1+0.12*tad end
   if name=="Buoyant" then score+=math.min(15,2*(tad+(bees.Tadpole or 0))) end
   if name=="Precise" then score+=12*late end
   score/=1+0.32*(bees[name] or 0)+0.06*(active[buffs[name]] or 0)
  elseif kind=="upgrade" then
   score=Advisor.upgrade(o,state)
   if not score or score<=0 then continue end
  elseif kind=="field" then
   score=(o.color==color and 50 or 10)+(o.preferred and 12 or 0)
   score+=math.min(30,10*(o.boost or 0))+(o.quest and 150 or 0)+(o.questColor and 80 or 0)
   score+=math.min(15,(levels.Homepage or 0)*4)*(o.starting and 1 or 0)
   score-=math.min(25,(o.distance or 0)*(0.015+late*0.025))
  else error("Unknown option type") end
  if score>high then best,high=o,score end
 end
 return best,high
end
return Advisor
