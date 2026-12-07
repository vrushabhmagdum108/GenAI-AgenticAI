/* =====================================================================
   workflows.js — topic content, animated workflows and code
   One running example everywhere: SMART LOAN APPROVAL SYSTEM (Banking)
   ===================================================================== */
(function(){
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const N = (id,label,x,y,type='agent') => ({id,label,x,y,type});
const E = (from,to,o={}) => Object.assign({from,to,id:from+'>'+to},o);
const S0 = (x=70,y=190,label='START') => N('start',label,x,y,'start');
const END_ = (x=790,y=190,label='END') => N('end',label,x,y,'end');
const clone = o => JSON.parse(JSON.stringify(o));
const inr = n => '₹'+Math.round(n).toLocaleString('en-IN');
const emi = (P,rate,months) => { const r=rate/12/100, k=Math.pow(1+r,months); return Math.round(P*r*k/(k-1)); };
function flow(init){
  let st = clone(init||{}); const steps=[];
  const api = {
    get st(){ return st; },
    s(n,e,log,upd,extra){
      if(upd) st = Object.assign({},st,upd);
      steps.push(Object.assign({n:n?[].concat(n):[], e:e?[].concat(e):[], log, st:clone(st)}, extra||{}));
      return api;
    },
    steps
  };
  return api;
}

const MODULES = [
  {name:'Agentic AI Fundamentals', topics:[1,2,3,4]},
  {name:'LangGraph Fundamentals', topics:[5,6,7,8]},
  {name:'Workflow Architectures', topics:[9,10,11,12]},
  {name:'Building Intelligent Agents', topics:[13,14,15,16,17,18]},
  {name:'Chatbot Development', topics:[19,20,21]},
  {name:'Practical Implementation', topics:[22]},
  {name:'Advanced Agentic AI', topics:[23,24,25,26,27], advanced:true}
];
const T = [];

/* =================== MODULE 1 — AGENTIC AI FUNDAMENTALS =================== */
T.push({
  title:'Introduction to Agentic AI using LangGraph',
  what:["<b>Agentic AI</b> is an AI system that works towards a goal by itself — it decides the steps, uses tools and checks results instead of only replying.", "<b>LangGraph</b> is a Python library for building such agents as a <b>graph</b> of steps.", "Each step is a <b>node</b> (a Python function); arrows called <b>edges</b> decide which step runs next.", "A shared <b>state</b> object carries the data from one step to the next."],
  why:["Real tasks need many steps, decisions and tool calls — LangGraph lets you control each one clearly.", "You can see, pause, resume and debug every step, which is essential in real applications."],
  explain:"Normal AI chat only answers the question you type. Agentic AI is different: you give it a goal, and it decides the steps, uses tools and checks the results on its own until the goal is reached. LangGraph is the Python library we use to build such agents. It arranges the agent's work as a graph — boxes (nodes) for each step and arrows (edges) for the order — so every step is clear and under your control.",
  definition:[{"term": "Agentic AI", "text": "Agentic AI is a type of artificial intelligence that can work towards a goal on its own. Instead of only answering a question, it plans the steps, uses tools to take actions, and checks the results until the goal is achieved."}, {"term": "LangGraph", "text": "LangGraph is a Python framework used to build AI agents. It represents the agent's work as a graph, where each step is a node and the connections between steps are edges, with shared data (state) passed between them."}],
  traits:[{"group": "Agentic AI", "items": ["It is goal-driven, which means it keeps working until the final outcome is reached, not just until it has replied once.", "It is autonomous, which means it decides the next step by itself without a human telling it what to do at every stage.", "It uses tools such as APIs, databases and calculators so it can take real actions and get live information."]}, {"group": "LangGraph", "items": ["It organises the agent's work as a graph, so you can clearly see every step and the order in which steps run.", "It keeps a shared state, so every step can read and update the same data during a run.", "It supports advanced features such as loops, branching, memory, pausing for a human and streaming results."]}],
  example:["Ravi applies for a <b>₹5,00,000 personal loan</b> in the bank app.", "The loan agent calls a tool to fetch his credit score — <b>780</b>.", "It calls another tool to calculate the EMI — <b>₹16,607/month</b>.", "With both results it decides <b>Approved</b> — nobody had to plan these steps for it."],
  anim(){
    const nodes=[S0(),N('agent','Loan agent',300,190,'llm'),N('credit','get_credit_score',570,85,'tool'),N('emi','calculate_emi',570,295,'tool'),END_()];
    const edges=[E('start','agent'),E('agent','credit',{curve:22}),E('credit','agent',{curve:22}),E('agent','emi',{curve:22}),E('emi','agent',{curve:22}),E('agent','end')];
    const f=flow({customer:'Ravi',amount:500000,credit_score:null,emi:null,decision:null});
    f.s('start',null,'Application: <b>Ravi · ₹5,00,000 · 36 months</b>')
     .s('agent','start>agent','Agent <b>plans</b>: check credit → compute EMI → decide',null,{pk:'application'})
     .s('credit','agent>credit','Agent calls tool <b>get_credit_score</b>',null,{pk:'PAN'})
     .s('agent','credit>agent','Result: CIBIL score <b>780</b> → good',{credit_score:780},{pk:'780'})
     .s('emi','agent>emi','Agent calls tool <b>calculate_emi</b> (12% p.a.)',null,{pk:'₹5L, 36m'})
     .s('agent','emi>agent','EMI = <b>₹16,607</b>/month — affordable',{emi:16607},{pk:'₹16,607'})
     .s('end','agent>end','Decision: <b>Approved</b> ✓ — goal reached without a human',{decision:'approved'},{pk:'approved'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):
    customer: str
    amount: int
    credit_score: int
    decision: str

def assess_loan(state: LoanState) -> dict:
    score = 780                              # would come from a credit-bureau tool
    decision = "approved" if score >= 750 else "manual review"
    return {"credit_score": score, "decision": decision}

builder = StateGraph(LoanState)
builder.add_node("assess_loan", assess_loan)
builder.add_edge(START, "assess_loan")
builder.add_edge("assess_loan", END)
graph = builder.compile()

print(graph.invoke({"customer": "Ravi", "amount": 500000}))`,
  output:`{'customer': 'Ravi', 'amount': 500000, 'credit_score': 780, 'decision': 'approved'}`,
  takeaway:'LangGraph turns a loan-processing agent into a clear, step-by-step graph.'
});

T.push({
  title:'Generative AI vs Agentic AI',
  what:["<b>Generative AI</b> takes a prompt and generates content — text, images or code — in one response.", "It does not take actions; it only produces an answer from what it already knows.", "<b>Agentic AI</b> receives a goal, makes a plan, calls tools, checks results and repeats until the goal is done.", "Simply: Generative AI <b>answers</b>, Agentic AI <b>finishes the task</b>."],
  why:["Use Generative AI when you only need an explanation, summary or draft.", "Use Agentic AI when the work needs real actions, live data and several steps."],
  explain:"Generative AI is like a very smart writer: you ask, it writes an answer in one go, and its job ends there. Agentic AI is like an assistant who actually does the work: it understands the goal, makes a plan, uses tools such as APIs or calculators, looks at the results and keeps going until the task is finished. Both use an LLM inside, but only Agentic AI takes actions in the real world.",
  definition:[{"term": "Generative AI", "text": "Generative AI is artificial intelligence that creates new content such as text, images or code based on a prompt. It produces one response from what it learned during training and does not perform actions."}, {"term": "Agentic AI", "text": "Agentic AI is artificial intelligence that uses a language model to plan and carry out a multi-step task. It can call tools, use live data, check its results and repeat steps until the goal is completed."}],
  traits:[{"group": "Generative AI", "items": ["It gives a single response to a single prompt, and its work is finished after that reply.", "It cannot take actions in the real world; it can only produce content such as an answer, summary or draft.", "Its knowledge comes from its training data, so it does not automatically know live or private information."]}, {"group": "Agentic AI", "items": ["It works in several steps and decides what to do next after looking at each result.", "It uses tools and live data, so it can actually perform tasks like checking records or calculating values.", "It checks whether the goal has been reached and tries again or changes its plan if the result is not good enough."]}],
  example:["<b>Generative AI:</b> you ask \"Explain personal loan eligibility\" and get a paragraph — nothing is processed.", "<b>Agentic AI:</b> you say \"Process Ravi's loan\".", "The agent fetches his credit score, calculates the EMI and checks it against his income.", "It ends with a real decision: <b>Approved, EMI ₹16,607</b>."],
  controls:[{id:'mode',type:'select',label:'Run',value:'both',options:[['both','Both, one after another'],['gen','Generative AI only'],['agent','Agentic AI only']]}],
  anim(p){
    const nodes=[N('gi','Prompt',110,95,'data'),N('gl','LLM',360,95,'llm'),N('go','Text answer',620,95,'data'),
      N('ag','Goal',90,280,'data'),N('ap','Plan',260,280,'llm'),N('at','Use tool',440,280,'tool'),N('ac','Check result',620,280,'agent'),N('ad','Done',790,280,'end')];
    const edges=[E('gi','gl'),E('gl','go'),E('ag','ap'),E('ap','at'),E('at','ac'),E('ac','ap',{curve:-58,label:'not done'}),E('ac','ad')];
    const groups=[{x:30,y:45,w:800,h:100,label:'GENERATIVE AI — one shot'},{x:30,y:212,w:800,h:150,label:'AGENTIC AI — goal-driven loop'}];
    const f=flow({});
    if(p.mode!=='agent'){
      f.s('gi',null,'<b>GenAI</b> prompt: "Explain personal loan eligibility"',{genai_prompt:'Explain personal loan eligibility'})
       .s('gl','gi>gl','LLM writes text in one pass',null,{pk:'prompt'})
       .s('go','gl>go','Output: a general explanation. <b>No loan is processed.</b>',{genai_output:'Eligibility depends on credit score, income…'},{pk:'text'});
    }
    if(p.mode!=='gen'){
      f.s('ag',null,'<b>Agentic AI</b> goal: "Process Ravi\'s ₹5L loan"',{agent_goal:'Process Ravi’s ₹5L loan'})
       .s('ap','ag>ap','Plan: 1) credit score 2) EMI 3) decide',{plan:['get_credit_score','calculate_emi','decide']},{pk:'goal'})
       .s('at','ap>at','Calls <b>get_credit_score("ABCDE1234F")</b>',null,{pk:'tool call'})
       .s('ac','at>ac','Observes: score 780 ✓ — EMI still unknown',{observations:['score = 780']},{pk:'780'})
       .s('ap','ac>ap','Not done → plan next action',null,{pk:'not done'})
       .s('at','ap>at','Calls <b>calculate_emi(500000, 12, 36)</b>',null,{pk:'tool call'})
       .s('ac','at>ac','Observes: EMI ₹16,607 ✓ — affordable',{observations:['score = 780','EMI = ₹16,607']},{pk:'₹16,607'})
       .s('ad','ac>ad','Goal complete → <b>loan approved</b>',{agent_result:'Approved, EMI ₹16,607'});
    }
    return {nodes,edges,groups,steps:f.steps};
  },
  code:String.raw`# pip install -U langchain langgraph langchain-openai
from langchain_openai import ChatOpenAI
from langchain.agents import create_agent        # builds a LangGraph agent
from langchain_core.tools import tool

llm = ChatOpenAI(model="gpt-4o-mini")

# Generative AI: one prompt -> one text answer
print(llm.invoke("Explain personal loan eligibility in 3 lines").content)

# Agentic AI: goal + tools + loop
@tool
def get_credit_score(pan: str) -> int:
    """Fetch the CIBIL credit score for a PAN number."""
    return 780

@tool
def calculate_emi(amount: int, annual_rate: float, months: int) -> int:
    """Calculate the monthly EMI of a loan."""
    r = annual_rate / 12 / 100
    return round(amount * r * (1 + r) ** months / ((1 + r) ** months - 1))

agent = create_agent(llm, tools=[get_credit_score, calculate_emi])
result = agent.invoke({"messages": [{"role": "user", "content":
    "Ravi (PAN ABCDE1234F) wants ₹5,00,000 for 36 months at 12%. Eligible? EMI?"}]})
print(result["messages"][-1].content)`,
  output:`Eligibility depends on credit score, stable income and existing EMIs...

Ravi's credit score is 780 (good). The EMI is ₹16,607/month for 36 months
at 12%. He is eligible for the loan.`,
  takeaway:'Generative AI explains the loan; Agentic AI actually processes it.'
});

T.push({
  title:'What is Agentic AI?',
  what:["An agent works in a loop: <b>Reason</b> (decide what to do) → <b>Act</b> (use a tool) → <b>Observe</b> (read the result).", "It repeats this loop until the goal is reached or no options are left.", "It has four parts: a <b>goal</b>, an <b>LLM</b> to think, <b>tools</b> to act and <b>memory</b> to remember results.", "It chooses its own next step instead of following a fixed script."],
  why:["Solves open-ended problems where the steps are not known in advance.", "Adapts when a result is not good enough — it simply tries another option."],
  explain:"An AI agent works in a simple repeating cycle. First it thinks about what to do next (reason), then it does it using a tool (act), then it looks at what happened (observe). If the goal is not reached yet, it goes back to thinking and tries again with this new information. This loop is what lets an agent solve problems that cannot be planned completely in advance.",
  definition:[{"term": "AI agent", "text": "An AI agent is a program that uses a language model to achieve a goal by repeating a cycle of thinking, acting and observing. It continues this cycle until the goal is reached or no further action is possible."}],
  traits:[{"group": null, "items": ["The agent can perceive information, which means it reads the user's input and the results of its own actions.", "The agent can reason, which means a language model decides what the best next step is.", "The agent can act, which means it calls tools such as search, calculation or an external API to do real work.", "The agent has memory, which means it remembers earlier steps and results so it does not repeat work unnecessarily.", "The agent is autonomous, which means it repeats the cycle on its own without needing step-by-step instructions."]}],
  example:["Goal: find the shortest tenure where Ravi's EMI fits his <b>monthly budget</b>.", "The agent tries <b>36 months</b> → EMI ₹16,607 → too high.", "It tries <b>48 months</b> → EMI ₹13,167 → fits a ₹14,000 budget.", "It stops and answers <b>\"Choose 48 months\"</b> — it found the path on its own."],
  controls:[{id:'budget',type:'select',label:'Ravi’s EMI budget',value:'14000',options:[['17000','₹17,000 / month'],['14000','₹14,000 / month'],['12000','₹12,000 / month'],['10000','₹10,000 / month']]}],
  anim(p){
    const b=+p.budget, P=500000;
    const nodes=[N('start','Goal',70,100,'start'),N('reason','Reason (LLM)',300,100,'llm'),N('act','Act: calculate_emi',590,100,'tool'),N('obs','Observe result',590,290,'data'),N('end','Answer',300,290,'end')];
    const edges=[E('start','reason'),E('reason','act'),E('act','obs'),E('obs','reason',{label:'loop'}),E('reason','end',{label:'goal met'})];
    const f=flow({goal:`EMI ≤ ${inr(b)} for ₹5,00,000`,tried:[],answer:null});
    f.s('start',null,`Goal: shortest tenure with EMI ≤ <b>${inr(b)}</b>`);
    let from='start>reason', found=null; const tried=[];
    [36,48,60].forEach((m,i)=>{
      if(found) return;
      const e=emi(P,12,m);
      f.s('reason',from,i?`Too high → reason: try <b>${m} months</b>`:`Reason: start with <b>${m} months</b>`,null,{pk:i?'retry':'goal'})
       .s('act','reason>act',`Act: <b>calculate_emi(500000, ${m})</b>`,null,{pk:`${m} months`});
      tried.push(`${m}m → ${inr(e)}`);
      f.s('obs','act>obs',`Observe: EMI = <b>${inr(e)}</b>`,{tried:tried.slice()},{pk:inr(e)});
      from='obs>reason'; if(e<=b) found=[m,e];
    });
    if(found) f.s('reason','obs>reason',`${inr(found[1])} ≤ ${inr(b)} → <b>goal met</b>`,null,{pk:'fits ✓'})
              .s('end','reason>end',`Answer: offer <b>${found[0]} months</b> at ${inr(found[1])}/month`,{answer:`${found[0]} months, EMI ${inr(found[1])}`});
    else f.s('reason','obs>reason','Even 60 months is over budget → stop',null,{pk:'none'})
         .s('end','reason>end','Answer: <b>reduce the loan amount</b> (max tenure reached)',{answer:'Reduce amount'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from langchain_core.tools import tool
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, MessagesState, START
from langgraph.prebuilt import ToolNode, tools_condition

@tool
def calculate_emi(amount: int, months: int) -> int:
    """Monthly EMI at 12% yearly interest."""
    r = 0.01
    return round(amount * r * (1 + r) ** months / ((1 + r) ** months - 1))

tools = [calculate_emi]
llm = ChatOpenAI(model="gpt-4o-mini").bind_tools(tools)

def reason(state: MessagesState):                        # think
    return {"messages": [llm.invoke(state["messages"])]}

builder = StateGraph(MessagesState)
builder.add_node("reason", reason)
builder.add_node("tools", ToolNode(tools))               # act
builder.add_edge(START, "reason")
builder.add_conditional_edges("reason", tools_condition)  # tool call? -> tools, else END
builder.add_edge("tools", "reason")                      # observe -> think again
agent = builder.compile()

agent.invoke({"messages": [("user",
    "Shortest tenure (36/48/60 months) for ₹5,00,000 with EMI under ₹14,000?")]})`,
  output:`calculate_emi(500000, 36) → 16607   (too high)
calculate_emi(500000, 48) → 13167   (fits)
AI: Choose 48 months — EMI ₹13,167/month.`,
  takeaway:'Agentic AI keeps looping reason → act → observe until the goal is met.'
});

T.push({
  title:'LangChain vs LangGraph',
  what:["<b>LangChain</b> provides building blocks: LLMs, prompts, tools and output parsers.", "It connects them in a <b>straight chain</b>: step 1 → step 2 → step 3, always in the same order.", "<b>LangGraph</b> is built on top of LangChain and runs steps as a <b>graph</b> instead of a line.", "A graph can <b>loop back</b>, <b>branch</b> into different paths, keep <b>state</b> and <b>pause</b> for a human."],
  why:["LangChain is enough for simple one-direction tasks like summarising or translating.", "LangGraph is needed when the flow must retry, decide, remember or wait for approval."],
  explain:["<b>LangChain</b> runs the steps in a straight line, one after another, and stops at the end. It cannot go back or choose a different path.", "<b>LangChain example:</b> question → find matching documents → write the answer.", "<b>LangGraph</b> runs the steps as a graph, so after every step it can decide what to do next.", "LangGraph can <b>loop back</b> to retry, <b>branch</b> to a different path, <b>remember</b> data in its state and <b>pause</b> for a human.", "<b>LangGraph example:</b> write an answer → check it → if it is wrong, try again → ask a human to approve → reply.", "<b>When to use:</b> LangChain for simple tasks with fixed steps; LangGraph for agents that need decisions, retries, memory or human approval."],
  definition:[{"term": "LangChain", "text": "LangChain is an open-source framework that helps developers build applications using LLMs. It provides ready-made components such as models, prompts, tools, retrievers and output parsers, and connects them into a chain that runs step by step in a fixed order, from start to end."}, {"term": "LangGraph", "text": "LangGraph is an open-source framework, built by the LangChain team, for creating AI agents and multi-step workflows as a graph. In LangGraph, each step is a node, the edges decide which step runs next and a shared state stores the data, so the workflow can repeat steps, choose different paths, remember progress and wait for human approval."}],
  traits:[{"group": "LangChain", "items": ["It connects steps in a straight line, so the output of one step always goes directly to the next step.", "It is very easy to start with and is ideal for simple tasks such as summarising, translating or answering questions.", "It does not naturally support loops, branching decisions or pausing a workflow in the middle."]}, {"group": "LangGraph", "items": ["It allows cycles, so the workflow can go back to an earlier step to retry or improve a result.", "It keeps a shared state and can save checkpoints, which makes long and complex workflows reliable.", "It works together with LangChain, because LangGraph nodes often use LangChain models and tools inside them."]}],
  example:["Summarising Ravi's 6-month bank statement is a straight line → <b>LangChain</b>.", "Verifying his income is different: if salary credits look unclear, the agent re-checks them.", "If it is still unclear, the case is sent to a <b>loan officer</b>.", "That loop and that branch need <b>LangGraph</b>."],
  controls:[{id:'mode',type:'select',label:'Scenario',value:'retry',options:[['chain','LangChain: summarise statement'],['ok','LangGraph: income verified'],['retry','LangGraph: retry, then officer']]}],
  anim(p){
    const nodes=[N('lp','Prompt',110,90,'data'),N('ll','LLM',330,90,'llm'),N('lo','Output parser',550,90,'tool'),N('lr','Summary',780,90,'end'),
      S0(70,285),N('agent','Income agent',250,285,'llm'),N('check','Verify income',460,285,'agent'),N('human','Loan officer',645,335,'human'),END_(800,285)];
    const edges=[E('lp','ll'),E('ll','lo'),E('lo','lr'),E('start','agent'),E('agent','check'),E('check','agent',{curve:48,label:'retry'}),E('check','end',{label:'ok'}),E('check','human',{label:'escalate'}),E('human','end')];
    const groups=[{x:30,y:42,w:810,h:96,label:'LANGCHAIN — fixed straight line'},{x:30,y:200,w:810,h:170,label:'LANGGRAPH — loops & branches'}];
    const f=flow({});
    if(p.mode==='chain'){
      f.s('lp',null,'Prompt filled with Ravi\'s 6-month bank statement',{input:'Summarise: <statement>'})
       .s('ll','lp>ll','LLM runs once',null,{pk:'prompt'})
       .s('lo','ll>lo','Parser cleans the output',null,{pk:'raw text'})
       .s('lr','lo>lr','Summary returned. <b>Cannot loop or branch.</b>',{output:'Avg salary ₹85,000; 2 EMIs'},{pk:'summary'});
    } else {
      f.s('start',null,'Task: verify Ravi\'s monthly income',{task:'verify income',attempts:0})
       .s('agent','start>agent','Agent reads salary credits from statement',{attempts:1,income:'unclear'},{pk:'statement'});
      if(p.mode==='ok') f.s('check','agent>check','Salary ₹85,000 credited every month ✓',{verified:true,income:85000},{pk:'₹85,000'}).s('end','check>end','Branch <b>ok</b> → continue',null,{pk:'verified'});
      else f.s('check','agent>check','Salary credits irregular ✗',{verified:false},{pk:'unclear'})
           .s('agent','check>agent','<b>Loop back</b> → agent re-reads with Form-16',{attempts:2},{pk:'retry'})
           .s('check','agent>check','Still unclear ✗',null,{pk:'unclear'})
           .s('human','check>human','<b>Branch</b> → escalate to loan officer',null,{pk:'case'})
           .s('end','human>end','Officer verifies manually → continue',{verified:true,verified_by:'officer'},{pk:'verified'});
    }
    return {nodes,edges,groups,steps:f.steps};
  },
  code:String.raw`# LangChain: straight line (prompt | llm | parser)
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

llm = ChatOpenAI(model="gpt-4o-mini")
chain = ChatPromptTemplate.from_template("Summarise this bank statement: {text}") | llm | StrOutputParser()
summary = chain.invoke({"text": "...6 months of transactions..."})

# LangGraph: same blocks + loops and branches
def route(state) -> str:
    if state["verified"]:
        return "ok"
    return "retry" if state["attempts"] < 2 else "escalate"

builder.add_conditional_edges("verify_income", route,
    {"ok": END, "retry": "income_agent", "escalate": "loan_officer"})`,
  output:`chain  → "Average salary ₹85,000/month, 2 active EMIs, no bounced cheques."
graph  → verify_income → retry → verify_income → loan_officer → END`,
  takeaway:'Use LangChain for straight lines; LangGraph when the flow needs loops or decisions.'
});

/* =================== MODULE 2 — LANGGRAPH FUNDAMENTALS =================== */
T.push({
  title:'LangGraph Core Concepts',
  what:["<b>State</b>: a shared dictionary (defined with <code class=\"i\">TypedDict</code>) that holds all data of one run.", "<b>Node</b>: a normal Python function that reads the state and returns the values it wants to change.", "<b>Edge</b>: a connection that tells LangGraph which node runs after the current one.", "You build the graph, call <code class=\"i\">compile()</code> to make it runnable, then <code class=\"i\">invoke()</code> to run it with input."],
  why:["Every LangGraph app, from simple to multi-agent, is made of these same pieces.", "Small functions are easy to test, reuse and replace."],
  explain:"Every LangGraph program is made of three things. The state is one shared dictionary that holds all the data. Nodes are ordinary Python functions that read the state and return the values they want to change. Edges tell LangGraph which node runs after which. You add nodes and edges to a StateGraph, compile it, and then run it with invoke() by passing the starting data.",
  definition:[{"term": "State", "text": "State is the shared data of a LangGraph workflow. It is usually defined as a TypedDict and is passed to every node.", "pts": ["The state is defined once at the start, usually as a <code>TypedDict</code> (or a Pydantic model) that lists every key and its data type, for example salary, loan_amount, emi and eligible.", "Every node reads the current state and returns only the keys it changes, and LangGraph merges that update into the state.", "By default, a new value replaces the old value, but a reducer such as <code>add_messages</code> can add new items to a list instead.", "The final state is the result that <code>invoke()</code> returns when the workflow finishes."]}, {"term": "Node", "text": "A node is a Python function that performs one piece of work. It receives the current state and returns only the values it wants to change.", "pts": ["A node is added to the graph with <code>graph.add_node(\"calculate_emi\", calculate_emi)</code>, where the first value is its name and the second is the function.", "A good node does one clear job, such as calculating the EMI or checking eligibility.", "A node can call an LLM, a tool, an API or plain Python code.", "A node returns a small dictionary with only the changed values, for example <code>{\"emi\": 10624}</code>, instead of the whole state."]}, {"term": "Edge", "text": "An edge is a connection between two nodes that decides which node runs next. Edges can be fixed or can depend on a condition.", "pts": ["A normal edge, written as <code>add_edge(\"a\", \"b\")</code>, means that node b always runs after node a.", "A conditional edge, written as <code>add_conditional_edges(\"a\", router)</code>, uses a router function that reads the state and returns the name of the next node.", "The special <code>START</code> point shows where the graph begins, and the <code>END</code> point shows where it finishes.", "An edge can point back to an earlier node to create a loop, for example to retry a step that failed."]}, {"term": "StateGraph", "text": "A StateGraph is the object that combines the state, nodes and edges into a workflow. After it is compiled, it can be run with input data using invoke().", "pts": ["A StateGraph is created with <code>StateGraph(State)</code>, using the state class that was defined earlier.", "A StateGraph is built step by step with <code>add_node()</code> and <code>add_edge()</code>, and then <code>compile()</code> checks it and turns it into a runnable app.", "A compiled graph is run with <code>app.invoke({...})</code>, and <code>app.stream()</code> can be used to see each step as it runs.", "The <code>compile()</code> method can also take a checkpointer for memory and breakpoints for human approval."]}],
  traits:[{"group": null, "items": ["The state is defined with a TypedDict, so every node knows exactly which keys and data types are available.", "Each node is a normal Python function, which makes it easy to write, test and reuse.", "Edges control the order of execution and can be either fixed or decided at run time.", "The compile() method checks that the graph is valid and turns it into a runnable application.", "The invoke() method runs the whole graph with the given input and returns the final state."]}],
  example:["The state holds <b>salary, loan amount, EMI</b> and <b>eligible</b>.", "Node 1 <b>calculate_emi</b> reads the amount and writes the EMI.", "Node 2 <b>check_eligibility</b> checks that the EMI is at most 50% of the salary.", "Move the sliders in the animation to change salary or amount and watch the result."],
  controls:[{id:'salary',type:'range',label:'Monthly salary',min:20000,max:200000,step:5000,value:60000,fmt:'inr'},{id:'amount',type:'range',label:'Loan amount',min:100000,max:2000000,step:50000,value:500000,fmt:'inr'}],
  anim(p){
    const sal=+p.salary, amt=+p.amount, e=emi(amt,12,36), ok=e<=sal*0.5;
    const nodes=[S0(),N('calc','calculate_emi',320,190),N('check','check_eligibility',570,190),END_(800)];
    const edges=[E('start','calc'),E('calc','check'),E('check','end')];
    const f=flow({salary:sal,amount:amt,emi:null,eligible:null});
    f.s('start',null,`invoke({"salary": ${sal}, "amount": ${amt}})`)
     .s('calc','start>calc',`Node returns <b>{"emi": ${e}}</b> (12%, 36 months)`,{emi:e},{pk:'state'})
     .s('check','calc>check',`EMI ${inr(e)} vs limit ${inr(sal*0.5)} → <b>${ok?'eligible ✓':'not eligible ✗'}</b>`,{eligible:ok},{pk:inr(e)})
     .s('end','check>end','END → invoke() returns the final state',null,{pk:'state'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):                       # 1) State
    salary: int
    amount: int
    emi: int
    eligible: bool

def calculate_emi(state: LoanState) -> dict:      # 2) Nodes
    r, n = 0.01, 36                               # 12% yearly, 36 months
    k = (1 + r) ** n
    return {"emi": round(state["amount"] * r * k / (k - 1))}

def check_eligibility(state: LoanState) -> dict:
    return {"eligible": state["emi"] <= state["salary"] * 0.5}

builder = StateGraph(LoanState)
builder.add_node("calculate_emi", calculate_emi)
builder.add_node("check_eligibility", check_eligibility)
builder.add_edge(START, "calculate_emi")          # 3) Edges
builder.add_edge("calculate_emi", "check_eligibility")
builder.add_edge("check_eligibility", END)
graph = builder.compile()                         # 4) Compile & run

print(graph.invoke({"salary": 60000, "amount": 500000}))`,
  output:`{'salary': 60000, 'amount': 500000, 'emi': 16607, 'eligible': True}`,
  takeaway:'State holds the data, nodes change it, edges decide the order.'
});

T.push({
  title:'State Management',
  what:["The state is described once as a <code class=\"i\">TypedDict</code> — a list of keys and their types.", "Every node receives the <b>full current state</b> as its input.", "A node returns <b>only the keys it changed</b> (a partial update), not the whole state.", "LangGraph merges that update, so the next node always sees the latest values."],
  why:["No need to pass variables from function to function by hand.", "At any moment you can inspect exactly what data the workflow has."],
  explain:"Think of the state as one shared form that is passed from desk to desk. You define its fields once using a TypedDict. Each node fills in or changes only its own fields and returns just those fields, not the whole form. LangGraph automatically merges these small updates, so the next node always sees the latest, complete data without you passing variables around by hand.",
  definition:[{"term": "State management", "text": "State management is the way LangGraph stores and updates the data of a workflow while it runs. The structure of the data is defined once, and every node returns small updates that LangGraph automatically merges into the shared state."}],
  traits:[{"group": null, "items": ["The state follows a schema, which means all keys and their data types are declared once at the start.", "The state is shared, which means every node reads the same, most recent version of the data.", "Nodes return partial updates, which means each node only sends back the keys it has changed.", "LangGraph merges the updates automatically, so you never have to pass variables between functions manually.", "The state can be inspected or saved after any step, which makes debugging and auditing much easier."]}],
  example:["The application starts with only the <b>customer name</b> and <b>loan amount</b>.", "<b>verify_kyc</b> adds kyc_status = \"verified\".", "<b>fetch_credit</b> adds credit_score = 780.", "<b>assess_risk</b> reads that score and adds risk = \"low\" — the state fills up step by step."],
  controls:[{id:'who',type:'select',label:'Applicant',value:'ravi',options:[['ravi','Ravi — score 780'],['meera','Meera — score 700'],['karan','Karan — score 610']]}],
  anim(p){
    const A={ravi:['Ravi',780,'low'],meera:['Meera',700,'medium'],karan:['Karan',610,'high']}[p.who];
    const nodes=[S0(60),N('kyc','verify_kyc',240,190),N('credit','fetch_credit',440,190,'tool'),N('risk','assess_risk',630,190,'llm'),END_(800)];
    const edges=[E('start','kyc'),E('kyc','credit'),E('credit','risk'),E('risk','end')];
    const f=flow({customer:A[0],amount:500000,kyc_status:null,credit_score:null,risk:null});
    f.s('start',null,'Initial state: only <b>customer</b> and <b>amount</b> filled')
     .s('kyc','start>kyc','Returns only <b>{"kyc_status": "verified"}</b>',{kyc_status:'verified'},{pk:'state'})
     .s('credit','kyc>credit',`Returns only <b>{"credit_score": ${A[1]}}</b> → merged`,{credit_score:A[1]},{pk:'state'})
     .s('risk','credit>risk',`Reads credit_score from state → <b>{"risk": "${A[2]}"}</b>`,{risk:A[2]},{pk:'state'})
     .s('end','risk>end','Final state has every key filled',null,{pk:'state'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):
    customer: str
    amount: int
    kyc_status: str
    credit_score: int
    risk: str

def verify_kyc(state: LoanState) -> dict:
    return {"kyc_status": "verified"}           # partial update only

def fetch_credit(state: LoanState) -> dict:
    return {"credit_score": 780}

def assess_risk(state: LoanState) -> dict:
    s = state["credit_score"]                   # reads earlier update
    return {"risk": "low" if s >= 750 else "medium" if s >= 650 else "high"}

builder = StateGraph(LoanState)
for name, fn in [("verify_kyc", verify_kyc), ("fetch_credit", fetch_credit),
                 ("assess_risk", assess_risk)]:
    builder.add_node(name, fn)
builder.add_edge(START, "verify_kyc")
builder.add_edge("verify_kyc", "fetch_credit")
builder.add_edge("fetch_credit", "assess_risk")
builder.add_edge("assess_risk", END)

print(builder.compile().invoke({"customer": "Ravi", "amount": 500000}))`,
  output:`{'customer': 'Ravi', 'amount': 500000, 'kyc_status': 'verified',
 'credit_score': 780, 'risk': 'low'}`,
  takeaway:'Nodes return only what changed; LangGraph keeps the full loan state in sync.'
});

T.push({
  title:'Nodes, Edges, START & END',
  what:["A <b>node</b> is one unit of work — any Python function added with <code class=\"i\">add_node()</code>.", "An <b>edge</b> is an arrow added with <code class=\"i\">add_edge()</code> that says \"after this node, run that node\".", "<b>START</b> is the built-in entry point; its edge picks the first node.", "<b>END</b> is the built-in exit point; reaching it stops the run and returns the final state."],
  why:["They define exactly what runs and in which order.", "Every graph needs a path from START to END."],
  explain:"A node is simply a Python function that does one piece of work. An edge is an arrow that tells LangGraph which node should run next. START and END are special built-in points: START marks where the graph begins, and END marks where it finishes and returns the final state. Connecting START → nodes → END with edges defines the exact path your program follows.",
  definition:[{"term": "Node", "text": "A node is a single unit of work in a graph, written as a Python function. It is added to the graph with add_node() and given a unique name."}, {"term": "Edge", "text": "An edge is a directed link from one node to another that decides what runs next. It is added with add_edge() and always points in one direction."}, {"term": "START", "text": "START is a special built-in entry point of every graph. The edge that leaves START decides which node runs first."}, {"term": "END", "text": "END is a special built-in exit point of every graph. When execution reaches END, the run stops and the final state is returned."}],
  traits:[{"group": null, "items": ["Each node must have a unique name, because edges use these names to connect nodes.", "Edges have a direction, so an edge from A to B means B runs after A, not the other way around.", "START and END are not functions that you write; they are provided by LangGraph automatically.", "Every valid graph must have at least one path that goes from START to END.", "Together, nodes and edges define the complete order in which the workflow runs."]}],
  example:["The smallest loan pipeline has just two nodes.", "<b>START → verify_kyc</b> checks the customer's identity.", "<b>verify_kyc → check_credit</b> checks the credit score.", "<b>check_credit → END</b> finishes and returns the result."],
  anim(){
    const nodes=[S0(),N('kyc','verify_kyc',320,190),N('credit','check_credit',570,190,'tool'),END_(800)];
    const edges=[E('start','kyc'),E('kyc','credit'),E('credit','end')];
    const f=flow({customer:'Ravi',kyc_ok:null,credit_ok:null});
    f.s('start',null,'<b>START</b> — entry point; the application enters here')
     .s(null,'start>kyc','<b>Edge</b> START → verify_kyc decides what runs first',null,{pk:'state'})
     .s('kyc',null,'<b>Node</b> verify_kyc runs (a plain Python function)',{kyc_ok:true})
     .s(null,'kyc>credit','<b>Edge</b> passes the updated state on',null,{pk:'state'})
     .s('credit',null,'<b>Node</b> check_credit runs',{credit_ok:true})
     .s(null,'credit>end','<b>Edge</b> to END',null,{pk:'state'})
     .s('end',null,'<b>END</b> — graph stops and returns the final state');
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):
    customer: str
    kyc_ok: bool
    credit_ok: bool

def verify_kyc(state: LoanState) -> dict:            # node
    return {"kyc_ok": True}

def check_credit(state: LoanState) -> dict:          # node
    return {"credit_ok": True}

builder = StateGraph(LoanState)
builder.add_node("verify_kyc", verify_kyc)
builder.add_node("check_credit", check_credit)
builder.add_edge(START, "verify_kyc")                # entry edge
builder.add_edge("verify_kyc", "check_credit")       # normal edge
builder.add_edge("check_credit", END)                # exit edge
graph = builder.compile()

print(graph.invoke({"customer": "Ravi"}))`,
  output:`{'customer': 'Ravi', 'kyc_ok': True, 'credit_ok': True}`,
  takeaway:'Nodes do the work; edges connect them from START to END.'
});

T.push({
  title:'Reducers',
  what:["A <b>reducer</b> is a rule that decides how a node's update is merged into a state key.", "Without a reducer, the new value <b>overwrites</b> the old one.", "With <code class=\"i\">Annotated[list, operator.add]</code>, new items are <b>appended</b> to the list.", "<code class=\"i\">add_messages</code> is a special reducer used for chat message lists."],
  why:["Keeps history instead of losing it — logs, messages, findings.", "Required when two parallel nodes write the same key; otherwise LangGraph raises <code class=\"i\">InvalidUpdateError</code>."],
  explain:"When a node returns a value for a state key, LangGraph needs to know how to combine it with the old value. That rule is called a reducer. With no reducer, the new value simply replaces the old one. With a reducer like operator.add on a list, the new items are added to the end, so earlier data is kept. Reducers are essential for histories, logs and when parallel nodes update the same key.",
  definition:[{"term": "Reducer", "text": "A reducer is a function attached to a state key that decides how a new value from a node is combined with the existing value. It controls whether the old value is replaced, extended or merged."}],
  traits:[{"group": null, "items": ["If no reducer is defined, the new value simply overwrites the old value of that key.", "The operator.add reducer appends new items to an existing list, so earlier items are kept.", "The add_messages reducer is designed for chat history and adds new messages to the conversation.", "A reducer is declared inside the state using Annotated, for example Annotated[list, operator.add].", "A reducer is required when two parallel nodes update the same key in the same step, otherwise LangGraph raises an error."]}],
  example:["The bank must keep an <b>audit log</b> of every check.", "The KYC agent writes <b>\"KYC verified 10:01\"</b>.", "The credit agent writes <b>\"CIBIL 780 fetched 10:02\"</b>.", "With operator.add both entries are kept; without it, the KYC entry is lost."],
  controls:[{id:'red',type:'select',label:'Reducer on audit_log',value:'add',options:[['add','operator.add → append'],['none','No reducer → overwrite']]}],
  anim(p){
    const add=p.red==='add';
    const nodes=[S0(),N('a','kyc_agent',300,190),N('b','credit_agent',540,190,'tool'),END_(780)];
    const edges=[E('start','a'),E('a','b'),E('b','end')];
    const f=flow({audit_log:[]});
    f.s('start',null,`audit_log: ${add?'<b>Annotated[list, operator.add]</b>':'<b>list</b> (no reducer)'}`)
     .s('a','start>a','kyc_agent returns <b>{"audit_log": ["KYC verified 10:01"]}</b>',{audit_log:['KYC verified 10:01']},{pk:'state'})
     .s('b','a>b','credit_agent returns <b>{"audit_log": ["CIBIL 780 fetched 10:02"]}</b>',{audit_log:add?['KYC verified 10:01','CIBIL 780 fetched 10:02']:['CIBIL 780 fetched 10:02']},{pk:'state'})
     .s('end','b>end',add?'Both entries kept ✓ — audit trail complete':'⚠ KYC entry <b>overwritten</b> — audit trail broken',null,{pk:'state'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`import operator
from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):
    audit_log: Annotated[list[str], operator.add]   # append, never overwrite
    decision: str                                   # no reducer = overwrite

def kyc_agent(state: LoanState) -> dict:
    return {"audit_log": ["KYC verified 10:01"]}

def credit_agent(state: LoanState) -> dict:
    return {"audit_log": ["CIBIL 780 fetched 10:02"]}

builder = StateGraph(LoanState)
builder.add_node("kyc_agent", kyc_agent)
builder.add_node("credit_agent", credit_agent)
builder.add_edge(START, "kyc_agent")
builder.add_edge("kyc_agent", "credit_agent")
builder.add_edge("credit_agent", END)

print(builder.compile().invoke({"audit_log": []})["audit_log"])`,
  output:`['KYC verified 10:01', 'CIBIL 780 fetched 10:02']`,
  takeaway:'Reducers decide whether new values replace or add to the old ones.'
});

/* =================== MODULE 3 — WORKFLOW ARCHITECTURES =================== */
T.push({
  title:'Sequential Workflows',
  what:["Nodes run <b>one after another</b> in a fixed order, like a production line.", "Each node uses the output of the previous node as its input.", "Built with simple <code class=\"i\">add_edge()</code> calls — no conditions and no loops."],
  why:["Best when every step depends on the result of the step before it.", "The easiest workflow to understand, test and debug."],
  explain:"In a sequential workflow, nodes run one after another in a fixed order, exactly like an assembly line. Each node takes the result of the previous node and builds on it. There are no choices or loops — just a straight path from START to END. It is the simplest workflow and the right choice whenever each step truly depends on the step before it.",
  definition:[{"term": "Sequential workflow", "text": "A sequential workflow is a graph in which nodes run one after another in a fixed order. Each node uses the output of the previous node, and there are no branches or loops."}],
  traits:[{"group": null, "items": ["The workflow is linear, which means there is only one path from START to END.", "The order of steps is always the same, so the result is predictable and easy to understand.", "Each step depends on the result of the step before it.", "There are no conditions or loops, which keeps the design very simple.", "It is the easiest type of workflow to build, test and debug, so it is a good starting point."]}],
  example:["Step 1: <b>verify KYC</b> (PAN and Aadhaar).", "Step 2: the verified PAN is used to <b>fetch the credit score</b>.", "Step 3: the credit score is used to <b>assess risk</b>.", "No step can start until the previous one has finished."],
  controls:[{id:'name',type:'text',label:'Applicant name',value:'Ravi'}],
  anim(p){
    const nm=(p.name||'Ravi').trim()||'Ravi';
    const nodes=[S0(60),N('kyc','verify_kyc',245,190),N('credit','credit_check',445,190,'tool'),N('risk','assess_risk',635,190,'llm'),END_(800)];
    const edges=[E('start','kyc'),E('kyc','credit'),E('credit','risk'),E('risk','end')];
    const f=flow({customer:nm,kyc_status:'',credit_score:null,risk:''});
    f.s('start',null,`Application from <b>${esc(nm)}</b>`)
     .s('kyc','start>kyc','PAN + Aadhaar verified',{kyc_status:'verified'},{pk:'customer'})
     .s('credit','kyc>credit','Uses verified PAN → CIBIL score <b>780</b>',{credit_score:780},{pk:'PAN'})
     .s('risk','credit>risk','Uses credit score → risk <b>low</b>',{risk:'low'},{pk:'score 780'})
     .s('end','risk>end','Done — each step fed the next one',null,{pk:'state'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):
    customer: str
    kyc_status: str
    credit_score: int
    risk: str

def verify_kyc(state: LoanState) -> dict:
    return {"kyc_status": "verified"}

def credit_check(state: LoanState) -> dict:
    if state["kyc_status"] != "verified":            # depends on step 1
        return {"credit_score": 0}
    return {"credit_score": 780}

def assess_risk(state: LoanState) -> dict:          # depends on step 2
    return {"risk": "low" if state["credit_score"] >= 750 else "high"}

builder = StateGraph(LoanState)
builder.add_node("verify_kyc", verify_kyc)
builder.add_node("credit_check", credit_check)
builder.add_node("assess_risk", assess_risk)
builder.add_edge(START, "verify_kyc")
builder.add_edge("verify_kyc", "credit_check")
builder.add_edge("credit_check", "assess_risk")
builder.add_edge("assess_risk", END)

print(builder.compile().invoke({"customer": "Ravi"}))`,
  output:`{'customer': 'Ravi', 'kyc_status': 'verified', 'credit_score': 780, 'risk': 'low'}`,
  takeaway:'Sequential = each step\'s output becomes the next step\'s input.'
});

T.push({
  title:'Parallel Workflows',
  what:["One node connects to several nodes and they all <b>start at the same time</b> (fan-out).", "A later node is connected from all of them and <b>waits until every one finishes</b> (fan-in).", "In code, <code class=\"i\">add_edge([\"a\", \"b\", \"c\"], \"join\")</code> creates the wait-for-all join.", "Each parallel node should write its own state key to avoid conflicts."],
  why:["Independent tasks finish faster when they run together.", "Each task stays small and focused."],
  explain:"In a parallel workflow, one point splits into several nodes that all run at the same time, because their work does not depend on each other. Another node then waits until every parallel node has finished and combines their results. This is called fan-out (split) and fan-in (join). It saves time, because three independent tasks finish together instead of one after another.",
  definition:[{"term": "Parallel workflow", "text": "A parallel workflow is a graph in which several independent nodes run at the same time after a common starting point. A later node waits for all of them to finish and then combines their results."}],
  traits:[{"group": null, "items": ["Fan-out means one node starts several nodes at the same time.", "The branches run concurrently, which saves time when the tasks do not depend on each other.", "Fan-in means a join node waits until every branch has finished before it runs.", "Each branch should write to its own state key, or use a reducer, so that results do not conflict.", "Parallel workflows are useful whenever several checks or calculations can be done independently."]}],
  example:["Credit check, income check and fraud check do not depend on each other.", "So all three <b>start at the same moment</b>.", "The <b>risk_score</b> node waits for all three results.", "It combines them into one risk level — change the sliders to see it update."],
  controls:[{id:'score',type:'range',label:'CIBIL score',min:300,max:900,step:10,value:780},{id:'salary',type:'range',label:'Monthly salary',min:20000,max:200000,step:5000,value:85000,fmt:'inr'},{id:'fraud',type:'select',label:'Fraud check',value:'clear',options:[['clear','Clear'],['flag','Flagged']]}],
  anim(p){
    const sc=+p.score, sal=+p.salary, fr=p.fraud==='flag', e=16607, foir=Math.round(e/sal*100);
    const risk=fr?'high':(sc>=750&&foir<=50)?'low':(sc>=650&&foir<=60)?'medium':'high';
    const nodes=[S0(),N('credit','credit_check',330,80,'tool'),N('income','income_check',330,190),N('fraud','fraud_check',330,300),N('risk','risk_score',590,190,'llm'),END_(800)];
    const edges=[E('start','credit'),E('start','income'),E('start','fraud'),E('credit','risk'),E('income','risk'),E('fraud','risk'),E('risk','end')];
    const f=flow({customer:'Ravi',emi:e,credit_score:null,emi_to_income:null,fraud_flag:null,risk:null});
    f.s('start',null,'Application received — 3 independent checks needed')
     .s(['credit','income','fraud'],['start>credit','start>income','start>fraud'],'<b>Fan-out</b>: 3 checks start at the <b>same time</b>',null,{pk:'state'})
     .s(['credit','income','fraud'],null,'Each writes its <b>own key</b> → no conflict',{credit_score:sc,emi_to_income:foir+'%',fraud_flag:fr})
     .s('risk',['credit>risk','income>risk','fraud>risk'],`<b>Fan-in</b>: risk_score waited for all 3 → risk <b>${risk}</b>`,{risk},{pk:'results'})
     .s('end','risk>end','Done in 3 steps instead of 5',null,{pk:'state'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):
    salary: int
    emi: int
    credit_score: int
    emi_to_income: float
    fraud_flag: bool
    risk: str

def credit_check(s): return {"credit_score": 780}
def income_check(s): return {"emi_to_income": s["emi"] / s["salary"]}
def fraud_check(s):  return {"fraud_flag": False}

def risk_score(s):
    if s["fraud_flag"]:
        return {"risk": "high"}
    good = s["credit_score"] >= 750 and s["emi_to_income"] <= 0.5
    return {"risk": "low" if good else "medium"}

builder = StateGraph(LoanState)
for name, fn in [("credit_check", credit_check), ("income_check", income_check),
                 ("fraud_check", fraud_check)]:
    builder.add_node(name, fn)
    builder.add_edge(START, name)                                    # fan-out
builder.add_node("risk_score", risk_score)
builder.add_edge(["credit_check", "income_check", "fraud_check"], "risk_score")  # fan-in
builder.add_edge("risk_score", END)

print(builder.compile().invoke({"salary": 85000, "emi": 16607}))`,
  output:`{'salary': 85000, 'emi': 16607, 'credit_score': 780, 'emi_to_income': 0.19537647058823528,
 'fraud_flag': False, 'risk': 'low'}`,
  takeaway:'Independent checks run together; the join node waits for all of them.'
});

T.push({
  title:'Conditional Workflows',
  what:["A <b>router function</b> reads the current state and returns the name of the next node.", "It is attached with <code class=\"i\">add_conditional_edges(node, router)</code>.", "Only the path the router returns is executed; the other paths are skipped."],
  why:["Different inputs need different handling.", "Saves time and cost by running only what is needed."],
  explain:"A conditional workflow lets the graph choose its path at run time. After a node finishes, a small router function looks at the current state and returns the name of the node that should run next. Only that chosen path is executed and the others are skipped. This is how one graph can handle different situations with different logic.",
  definition:[{"term": "Conditional workflow", "text": "A conditional workflow is a graph in which the next step is chosen while the program is running. A router function looks at the current state and returns the name of the node that should run next."}],
  traits:[{"group": null, "items": ["The path is decided at run time, based on the actual data in the state.", "A router function contains the decision logic and returns the name of the next node.", "Only the chosen path is executed, and all other possible paths are skipped.", "Conditional edges are added to the graph with the add_conditional_edges() method.", "This allows one graph to handle many different situations with different logic."]}],
  example:["The router looks at the applicant's <b>credit score</b>.", "<b>750 or above</b> → auto_approve.", "<b>650 to 749</b> → manual_review by an officer.", "<b>Below 650</b> → reject_loan. Move the slider to see the route change."],
  controls:[{id:'score',type:'range',label:'CIBIL score (move it — the route changes)',min:300,max:900,step:10,value:780}],
  anim(p){
    const sc=+p.score, t=sc>=750?'approve':sc>=650?'review':'reject';
    const nodes=[S0(),N('router','route_by_score',280,190),N('approve','auto_approve',570,80,'tool'),N('review','manual_review',570,190,'human'),N('reject','reject_loan',570,300),END_(800)];
    const edges=[E('start','router'),E('router','approve',{label:'≥ 750'}),E('router','review',{label:'650–749'}),E('router','reject',{label:'< 650'}),E('approve','end'),E('review','end'),E('reject','end')];
    const msg={approve:'Approved instantly ✓',review:'Sent to a loan officer\'s queue',reject:'Rejection letter with reason'}[t];
    const f=flow({customer:'Ravi',credit_score:sc,decision:null});
    f.s('start',null,`Applicant CIBIL score: <b>${sc}</b>`)
     .s('router','start>router',`Router checks ${sc} → returns <b>"${t==='approve'?'auto_approve':t==='review'?'manual_review':'reject_loan'}"</b>`,null,{pk:'score '+sc})
     .s(t,'router>'+t,`Only this path runs — others skipped. ${msg}`,{decision:{approve:'approved',review:'manual review',reject:'rejected'}[t]},{pk:t})
     .s('end',t+'>end','END',null,{pk:'decision'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import Literal, TypedDict
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):
    credit_score: int
    decision: str

def route_by_score(s: LoanState) -> Literal["auto_approve", "manual_review", "reject_loan"]:
    if s["credit_score"] >= 750:
        return "auto_approve"
    if s["credit_score"] >= 650:
        return "manual_review"
    return "reject_loan"

def auto_approve(s):  return {"decision": "approved"}
def manual_review(s): return {"decision": "manual review"}
def reject_loan(s):   return {"decision": "rejected"}

builder = StateGraph(LoanState)
for name, fn in [("auto_approve", auto_approve), ("manual_review", manual_review),
                 ("reject_loan", reject_loan)]:
    builder.add_node(name, fn)
    builder.add_edge(name, END)
builder.add_conditional_edges(START, route_by_score)     # router picks ONE path
graph = builder.compile()

for score in (780, 700, 610):
    print(score, graph.invoke({"credit_score": score})["decision"])`,
  output:`780 approved
700 manual review
610 rejected`,
  takeaway:'A router function picks exactly one path based on the current state.'
});

T.push({
  title:'Iterative Workflows',
  what:["A <b>loop</b> is created when a conditional edge points back to an earlier node.", "The flow repeats <b>check → fix → check</b> until a condition is satisfied.", "Keep a counter in the state and <b>stop after a maximum</b> number of rounds."],
  why:["Many tasks need several attempts to become complete or correct.", "Automates follow-ups that a person would otherwise do by hand."],
  explain:"An iterative workflow repeats a set of steps until a condition is met. It works by adding a conditional edge that points back to an earlier node, which creates a loop. Each round checks the result and, if it is not good enough, goes back to fix or improve it. A counter in the state limits the number of rounds so the loop can never run forever.",
  definition:[{"term": "Iterative workflow", "text": "An iterative workflow is a graph that contains a loop. A conditional edge sends execution back to an earlier node again and again until a stopping condition is satisfied."}],
  traits:[{"group": null, "items": ["The graph contains a cycle, which means execution can return to a node that has already run.", "A condition decides whether the loop should continue or stop.", "A maximum number of iterations should always be set so that the loop can never run forever.", "Each round of the loop can improve or complete the result of the previous round.", "LangGraph also has a built-in recursion_limit that stops a run if it takes too many steps."]}],
  example:["A loan needs 3 documents: <b>PAN, salary slip and bank statement</b>.", "<b>check_documents</b> finds what is missing.", "<b>request_missing</b> asks the customer for it, then the flow loops back to check again.", "It stops when all documents are present, or after the maximum rounds."],
  controls:[{id:'have',type:'select',label:'Documents uploaded at start',value:'1',options:[['3','All 3'],['2','PAN + salary slip'],['1','PAN only'],['0','None']]},{id:'max',type:'range',label:'Max follow-up rounds',min:1,max:3,step:1,value:3}],
  anim(p){
    const all=['PAN','Salary slip','Bank statement']; let have=all.slice(0,+p.have); const max=+p.max;
    const nodes=[S0(),N('check','check_documents',300,190),N('ask','request_missing',300,325,'llm'),N('reject','mark_incomplete',600,300),END_(785,190,'credit check')];
    const edges=[E('start','check'),E('check','ask',{curve:26,label:'missing'}),E('ask','check',{curve:26,label:'uploaded'}),E('check','end',{label:'complete'}),E('check','reject',{label:'max reached'})];
    const f=flow({documents:have.slice(),missing:all.filter(d=>!have.includes(d)),round:0});
    f.s('start',null,`Uploaded: <b>${have.length?have.join(', '):'nothing'}</b>`);
    let round=0, from='start>check';
    while(true){
      const miss=all.filter(d=>!have.includes(d));
      f.s('check',from,miss.length?`Round ${round}: missing <b>${miss.join(', ')}</b>`:'All 3 documents present ✓',{missing:miss,round},{pk:'documents'});
      if(!miss.length){ f.s('end','check>end','Complete → move to <b>credit check</b>',null,{pk:'complete'}); break; }
      if(round>=max){ f.s('reject','check>reject',`Max ${max} rounds reached → application marked <b>incomplete</b>`,{status:'incomplete'},{pk:'stop'}); break; }
      round++;
      f.s('ask','check>ask',`Round ${round}: SMS/email asks for <b>${miss[0]}</b>`,{round},{pk:'request'});
      have.push(miss[0]);
      f.s('ask',null,`Customer uploads ${miss[0]}`,{documents:have.slice()});
      from='ask>check';
    }
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import TypedDict
from langgraph.graph import StateGraph, START, END

REQUIRED = {"PAN", "Salary slip", "Bank statement"}

class DocState(TypedDict):
    documents: list[str]
    missing: list[str]
    round: int

def check_documents(s: DocState) -> dict:
    return {"missing": sorted(REQUIRED - set(s["documents"]))}

def request_missing(s: DocState) -> dict:
    doc = s["missing"][0]
    print(f"Round {s['round'] + 1}: please upload {doc}")
    return {"documents": s["documents"] + [doc],      # simulate the upload
            "round": s["round"] + 1}

def route(s: DocState) -> str:
    if not s["missing"]:
        return "complete"
    return "stop" if s["round"] >= 3 else "ask"

builder = StateGraph(DocState)
builder.add_node("check_documents", check_documents)
builder.add_node("request_missing", request_missing)
builder.add_edge(START, "check_documents")
builder.add_conditional_edges("check_documents", route,
    {"complete": END, "stop": END, "ask": "request_missing"})
builder.add_edge("request_missing", "check_documents")    # loop back

builder.compile().invoke({"documents": ["PAN"], "round": 0})`,
  output:`Round 1: please upload Bank statement
Round 2: please upload Salary slip
→ missing = []  (complete)`,
  takeaway:'Loop back with a conditional edge — and always cap the rounds.'
});

/* =================== MODULE 4 — BUILDING INTELLIGENT AGENTS =================== */
T.push({
  title:'Tool Calling & Tool Integration',
  what:["A <b>tool</b> is a normal Python function with a description, marked with <code class=\"i\">@tool</code>.", "<code class=\"i\">bind_tools()</code> tells the LLM which tools exist; the LLM replies with a <b>tool call</b> (name + arguments).", "<code class=\"i\">ToolNode</code> runs the requested tool and the result is sent back to the LLM.", "<code class=\"i\">tools_condition</code> routes to the tools node only when the LLM asked for a tool."],
  why:["LLMs cannot access live data or calculate exactly on their own.", "Tools connect the agent to APIs, databases and calculators."],
  explain:"An LLM on its own can only produce text; it cannot fetch live data or run exact calculations. Tools solve this. You write normal Python functions, describe them, and tell the LLM they exist. When the LLM needs one, it asks for it by name with arguments; LangGraph runs the function and gives the result back to the LLM, which then writes the final answer.",
  definition:[{"term": "Tool calling", "text": "Tool calling is the ability of a language model to ask for an external function to be run with specific arguments. The model does not run the function itself; it only requests it."}, {"term": "Tool integration", "text": "Tool integration is the process of connecting those functions to the agent so they are actually executed. The result is then sent back to the model so it can continue its answer."}],
  traits:[{"group": null, "items": ["A tool is a Python function with a clear name, a description and typed inputs, usually created with the @tool decorator.", "The bind_tools() method tells the language model which tools exist and how to call them.", "When the model needs a tool, it returns a tool call that contains the tool name and the arguments.", "The ToolNode runs the requested function and returns the result as a tool message.", "The model reads the tool result and uses it to write a correct and up-to-date final answer."]}],
  example:["Ravi asks <b>\"What is my EMI for ₹5L over 3 years?\"</b>", "The LLM calls <b>calculate_emi(amount=500000, months=36)</b>.", "The tool returns <b>16607</b>.", "The LLM replies \"Your EMI is ₹16,607 per month.\" Try the other questions in the animation."],
  controls:[{id:'q',type:'select',label:'Customer asks',value:'emi',options:[['emi','EMI for ₹5L over 3 years?'],['score','What is my credit score?'],['bal','What is my account balance?'],['hi','Hi! (no tool needed)']]}],
  anim(p){
    const nodes=[S0(),N('chatbot','loan_assistant (LLM)',310,190,'llm'),N('tools','tools (ToolNode)',570,320,'tool'),END_(790)];
    const edges=[E('start','chatbot'),E('chatbot','tools',{curve:24,label:'tool_calls'}),E('tools','chatbot',{curve:24,label:'result'}),E('chatbot','end',{label:'no tool call'})];
    const C={emi:{q:'EMI for ₹5L over 3 years?',call:'calculate_emi(amount=500000, months=36)',res:'16607',ans:'Your EMI is ₹16,607/month.'},
             score:{q:'What is my credit score?',call:'get_credit_score(pan="ABCDE1234F")',res:'780',ans:'Your CIBIL score is 780 — excellent.'},
             bal:{q:'What is my account balance?',call:'get_account_balance(account_id="SB-1042")',res:'₹2,45,300',ans:'Your savings balance is ₹2,45,300.'},
             hi:{q:'Hi!',ans:'Hello Ravi! How can I help with your loan today?'}}[p.q];
    const m=['Human: '+C.q]; const f=flow({messages:m.slice()});
    f.s('start',null,`Ravi asks: <b>"${C.q}"</b>`);
    if(C.call){
      m.push('AI: tool_call → '+C.call);
      f.s('chatbot','start>chatbot',`LLM decides it needs a tool → <b>${C.call}</b>`,{messages:m.slice()},{pk:'messages'});
      m.push('Tool: '+C.res);
      f.s('tools','chatbot>tools','<b>tools_condition</b> routes to ToolNode, which runs it',{messages:m.slice()},{pk:C.call.split('(')[0]+'()'});
      m.push('AI: '+C.ans);
      f.s('chatbot','tools>chatbot',`Result <b>${C.res}</b> goes back → LLM writes the answer`,{messages:m.slice()},{pk:C.res});
      f.s('end','chatbot>end','No more tool calls → END',null,{pk:'answer'});
    } else {
      m.push('AI: '+C.ans);
      f.s('chatbot','start>chatbot','LLM answers directly — <b>no tool call</b>',{messages:m.slice()},{pk:'messages'})
       .s('end','chatbot>end','tools_condition routes to END',null,{pk:'answer'});
    }
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from langchain_core.tools import tool
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, MessagesState, START
from langgraph.prebuilt import ToolNode, tools_condition

@tool
def calculate_emi(amount: int, months: int) -> int:
    """Monthly EMI at 12% yearly interest."""
    r = 0.01
    return round(amount * r * (1 + r) ** months / ((1 + r) ** months - 1))

@tool
def get_credit_score(pan: str) -> int:
    """Fetch the CIBIL score for a PAN."""
    return 780

@tool
def get_account_balance(account_id: str) -> str:
    """Return the savings account balance."""
    return "₹2,45,300"

tools = [calculate_emi, get_credit_score, get_account_balance]
llm = ChatOpenAI(model="gpt-4o-mini").bind_tools(tools)     # LLM knows the tools

def loan_assistant(state: MessagesState):
    return {"messages": [llm.invoke(state["messages"])]}

builder = StateGraph(MessagesState)
builder.add_node("loan_assistant", loan_assistant)
builder.add_node("tools", ToolNode(tools))
builder.add_edge(START, "loan_assistant")
builder.add_conditional_edges("loan_assistant", tools_condition)
builder.add_edge("tools", "loan_assistant")
graph = builder.compile()

out = graph.invoke({"messages": [("user", "EMI for ₹5L over 3 years?")]})
print(out["messages"][-1].content)`,
  output:`Your EMI is ₹16,607 per month for 36 months.`,
  takeaway:'The LLM chooses the tool; LangGraph runs it and feeds the result back.'
});

T.push({
  title:'Human-in-the-Loop',
  what:["Human-in-the-loop means the graph <b>stops at a step and waits</b> for a person's decision.", "<code class=\"i\">interrupt()</code> pauses the run and sends a question to the user.", "The paused state is saved by a <b>checkpointer</b>, so nothing is lost while waiting.", "The run continues with <code class=\"i\">Command(resume=decision)</code>."],
  why:["Important or risky actions need human approval.", "A person can correct the AI before it causes damage."],
  explain:"Some decisions should not be made by AI alone. Human-in-the-loop lets the graph stop at a chosen step and wait for a person. The interrupt() function pauses the run and saves its state with a checkpointer, so it can wait minutes or days safely. When the person decides, the graph is resumed with their answer and continues from exactly where it stopped.",
  definition:[{"term": "Human-in-the-loop", "text": "Human-in-the-loop is a design where a workflow stops at a specific point and waits for a person to review, approve, reject or edit something. After the person responds, the workflow continues using their decision."}],
  traits:[{"group": null, "items": ["The interrupt() function pauses the graph at the chosen node.", "While the graph is paused, its state is saved by a checkpointer, so no data is lost.", "The workflow is resumed by calling the graph again with Command(resume=...), which carries the human's decision.", "The human's answer can change the path of the workflow, for example approve or reject.", "The graph can wait for minutes, hours or even days before the human responds."]}],
  example:["Loans up to <b>₹10 lakh</b> are approved automatically.", "Meera applies for <b>₹15 lakh</b>, so the graph pauses at officer_approval.", "The loan officer clicks <b>Approve</b> or <b>Reject</b>.", "The graph resumes and either disburses the loan or notifies her."],
  controls:[{id:'amt',type:'select',label:'Loan amount',value:'1500000',options:[['500000','₹5,00,000 (auto)'],['1500000','₹15,00,000 (needs officer)']]}],
  choiceKeys:['decision'],
  anim(p){
    const amt=+p.amt, big=amt>1000000;
    const nodes=[S0(60),N('prep','prepare_offer',220,190,'llm'),N('approval','officer_approval',430,190,'human'),N('disburse','disburse_loan',650,85,'tool'),N('cancel','notify_rejection',650,295),END_(800)];
    const edges=[E('start','prep'),E('prep','approval'),E('approval','disburse',{label:'approve'}),E('approval','cancel',{label:'reject'}),E('disburse','end'),E('cancel','end')];
    const f=flow({customer:'Meera',amount:amt,status:'new'});
    f.s('start',null,`Meera applies for <b>${inr(amt)}</b>`)
     .s('prep','start>prep','Agent prepares offer: 11.5%, 60 months',{offer:'11.5% · 60 months'},{pk:'application'});
    if(!big){
      f.s('approval','prep>approval','Amount ≤ ₹10L → <b>no interrupt</b>, auto-approved',{decision:'auto-approved'},{pk:'offer'})
       .s('disburse','approval>disburse','Loan disbursed ✓',{status:'disbursed'},{pk:'approve'})
       .s('end','disburse>end','END',null,{pk:'done'});
      return {nodes,edges,steps:f.steps};
    }
    f.s('approval','prep>approval','Amount > ₹10L → <b>interrupt()</b>: graph pauses, state saved',{status:'waiting_for_officer'},
        {pk:'approve?',choice:{key:'decision',prompt:`Loan officer: <b>approve ${inr(amt)} for Meera?</b>`,options:[{label:'✓ Approve',value:'approve'},{label:'✕ Reject',value:'reject',cls:'danger'}]}});
    if(p.decision==='approve') f.s('approval',null,'Officer → <b>Command(resume="approve")</b>; graph resumes',{decision:'approve'})
       .s('disburse','approval>disburse','Loan disbursed ✓',{status:'disbursed'},{pk:'approve'}).s('end','disburse>end','END',null,{pk:'done'});
    else if(p.decision==='reject') f.s('approval',null,'Officer → <b>Command(resume="reject")</b>; graph resumes',{decision:'reject'})
       .s('cancel','approval>cancel','Customer notified with reason',{status:'rejected'},{pk:'reject'}).s('end','cancel>end','END',null,{pk:'done'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import Literal, TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.types import interrupt, Command
from langgraph.checkpoint.memory import InMemorySaver

class LoanState(TypedDict):
    customer: str
    amount: int
    status: str

def officer_approval(s: LoanState) -> Command[Literal["disburse_loan", "notify_rejection"]]:
    if s["amount"] <= 1_000_000:
        return Command(goto="disburse_loan")                 # small loan: no pause
    decision = interrupt({"question": f"Approve ₹{s['amount']:,} for {s['customer']}?"})
    return Command(goto="disburse_loan" if decision == "approve" else "notify_rejection")

def disburse_loan(s):    return {"status": "disbursed"}
def notify_rejection(s): return {"status": "rejected"}

builder = StateGraph(LoanState)
builder.add_node("officer_approval", officer_approval)
builder.add_node("disburse_loan", disburse_loan)
builder.add_node("notify_rejection", notify_rejection)
builder.add_edge(START, "officer_approval")
builder.add_edge("disburse_loan", END)
builder.add_edge("notify_rejection", END)
graph = builder.compile(checkpointer=InMemorySaver())       # required for interrupts

config = {"configurable": {"thread_id": "LN-7002"}}
result = graph.invoke({"customer": "Meera", "amount": 1500000}, config)
print(result["__interrupt__"][0].value)                     # paused here
print(graph.invoke(Command(resume="approve"), config))      # officer decides`,
  output:`{'question': 'Approve ₹1,500,000 for Meera?'}
{'customer': 'Meera', 'amount': 1500000, 'status': 'disbursed'}`,
  takeaway:'interrupt() pauses for the officer; Command(resume=...) continues with the decision.'
});

T.push({
  title:'Memory in LangGraph',
  what:["<b>Short-term memory</b> is the history of one conversation, saved by a checkpointer.", "Each conversation has a <code class=\"i\">thread_id</code>; the same thread_id brings back the same history.", "<b>Long-term memory</b> is a <b>Store</b> that keeps facts across all conversations.", "Nodes read and write the Store with <code class=\"i\">store.get()</code> and <code class=\"i\">store.put()</code>."],
  why:["Users should not have to repeat information.", "Agents can personalise answers using what they learned earlier."],
  explain:"Memory lets an agent remember things. Short-term memory is the conversation history of one chat; a checkpointer saves it under a thread_id, so using the same thread_id brings the conversation back. Long-term memory is a separate Store that keeps important facts across all chats. Together they let the agent continue conversations and personalise its answers.",
  definition:[{"term": "Short-term memory", "text": "Short-term memory is the saved history of a single conversation. It is stored by a checkpointer and identified by a thread_id, so the same thread_id always brings back the same conversation."}, {"term": "Long-term memory", "text": "Long-term memory is information that is kept across many different conversations. It is stored in a Store and can be read or updated by any thread."}],
  traits:[{"group": "Short-term memory", "items": ["It is saved automatically by the checkpointer after every step of the graph.", "Each conversation has its own thread_id, so different conversations do not mix.", "It allows the agent to understand follow-up questions that refer to earlier messages."]}, {"group": "Long-term memory", "items": ["It is stored in a Store using a namespace and a key, similar to folders and file names.", "It is shared across threads, so a fact saved in one conversation can be used in another.", "It is used for lasting information such as user preferences or important past details."]}],
  example:["Ravi says <b>\"I need ₹5L for home renovation\"</b> in thread LN-5001.", "Later he asks <b>\"What was my loan for?\"</b>", "In the <b>same thread</b>, the bot remembers from the history.", "In a <b>new thread</b>, it remembers only if the fact was saved to the Store."],
  controls:[{id:'sc',type:'select',label:'Ask "What was my loan for?" in',value:'same',options:[['same','Same thread (LN-5001)'],['new','New thread (LN-5002)'],['store','New thread + long-term Store']]}],
  anim(p){
    const nodes=[N('user','Ravi',80,190,'human'),N('bot','loan_assistant',320,190,'llm'),N('ckpt','Checkpointer (per thread)',590,80,'data'),N('store','Store (long-term)',590,300,'data'),END_(800,190,'Reply')];
    const edges=[E('user','bot'),E('bot','ckpt',{curve:20}),E('ckpt','bot',{curve:20}),E('bot','store',{curve:20}),E('store','bot',{curve:20}),E('bot','end')];
    const useStore=p.sc==='store', t2=p.sc==='same'?'LN-5001':'LN-5002';
    const f=flow({thread_id:'LN-5001',messages:['Human: I need ₹5L for home renovation'],long_term:{}});
    f.s('user',null,'Turn 1 · thread LN-5001: <b>"I need ₹5L for home renovation"</b>')
     .s('bot','user>bot','Assistant: "Noted — ₹5L home renovation loan."',{messages:['Human: I need ₹5L for home renovation','AI: Noted — ₹5L home renovation loan.']},{pk:'message'});
    if(useStore) f.s('store','bot>store','Saves fact: <code class="i">store.put(("customers","ravi"), "loan", {...})</code>',{long_term:{purpose:'home renovation',amount:500000}},{pk:'purpose'});
    f.s('ckpt','bot>ckpt','Checkpointer saves <b>thread LN-5001</b>',null,{pk:'2 msgs'})
     .s('end','bot>end','Reply sent',null,{pk:'reply'});
    const hist=t2==='LN-5001'?['Human: I need ₹5L for home renovation','AI: Noted — ₹5L home renovation loan.','Human: What was my loan for?']:['Human: What was my loan for?'];
    f.s('user',null,`Turn 2 · thread ${t2}: <b>"What was my loan for?"</b>`,{thread_id:t2,messages:hist})
     .s('bot','user>bot','Assistant loads this thread\'s history',null,{pk:'message'});
    let ans;
    if(t2==='LN-5001'){ f.s(['ckpt','bot'],'ckpt>bot','Thread found ✓ (3 messages)',null,{pk:'history'}); ans='Your ₹5L loan is for home renovation.'; }
    else { f.s(['ckpt','bot'],'ckpt>bot','New thread → <b>no history</b> ✗',null,{pk:'empty'});
      if(useStore){ f.s(['store','bot'],'store>bot','Store lookup → purpose: home renovation ✓',null,{pk:'fact'}); ans='Your ₹5L loan is for home renovation.'; }
      else ans='Sorry, I don\'t have that information.'; }
    f.s('end','bot>end',`Reply: <b>"${ans}"</b>`,{messages:hist.concat('AI: '+ans)},{pk:'reply'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, MessagesState, START, END
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.store.memory import InMemoryStore
from langgraph.store.base import BaseStore

llm = ChatOpenAI(model="gpt-4o-mini")

def loan_assistant(state: MessagesState, *, store: BaseStore):
    saved = store.get(("customers", "ravi"), "loan")          # long-term memory
    facts = f"Known: {saved.value}" if saved else "No saved facts."
    reply = llm.invoke([("system", facts)] + state["messages"])
    if "renovation" in state["messages"][-1].content:
        store.put(("customers", "ravi"), "loan", {"purpose": "home renovation", "amount": 500000})
    return {"messages": [reply]}

builder = StateGraph(MessagesState)
builder.add_node("loan_assistant", loan_assistant)
builder.add_edge(START, "loan_assistant")
builder.add_edge("loan_assistant", END)
graph = builder.compile(checkpointer=InMemorySaver(),     # short-term (per thread)
                        store=InMemoryStore())            # long-term (all threads)

t1 = {"configurable": {"thread_id": "LN-5001"}}
graph.invoke({"messages": [("user", "I need ₹5L for home renovation")]}, t1)
t2 = {"configurable": {"thread_id": "LN-5002"}}
out = graph.invoke({"messages": [("user", "What was my loan for?")]}, t2)
print(out["messages"][-1].content)`,
  output:`Your ₹5L loan is for home renovation.   (found via the long-term Store)`,
  takeaway:'Checkpointer = memory within a conversation; Store = memory across conversations.'
});

T.push({
  title:'Streaming Responses',
  what:["<b>Streaming</b> sends output while the graph is still running, not only at the end.", "<code class=\"i\">stream_mode=\"messages\"</code> sends LLM tokens (words) one by one.", "<code class=\"i\">stream_mode=\"updates\"</code> sends each node's result as soon as that node finishes.", "<code class=\"i\">stream_mode=\"values\"</code> sends the full state after every step."],
  why:["Users see progress immediately, so the app feels fast.", "Long workflows can be monitored live."],
  explain:"Normally you wait until the whole graph finishes before you see any result. Streaming sends results while the graph is still running. You can stream the LLM's words one by one, each node's update as it finishes, or the full state after every step. This makes applications feel fast and lets users or developers watch progress live.",
  definition:[{"term": "Streaming", "text": "Streaming is the process of sending output step by step while the graph is still running. Instead of waiting for the whole result, the user or program receives small pieces of the result as soon as they are ready."}],
  traits:[{"group": null, "items": ["Results arrive incrementally, so the user sees progress immediately instead of waiting.", "The messages mode streams the language model's output word by word.", "The updates mode streams the changes made by each node as soon as that node finishes.", "The values mode streams the complete state after every step of the graph.", "The custom mode streams your own progress messages from inside a node."]}],
  example:["After approval, the <b>letter_writer</b> node writes Ravi's letter.", "With streaming, words appear on his screen <b>as they are generated</b>.", "Without streaming, the screen stays <b>blank</b> until the full letter is ready.", "Switch the option in the animation to compare both."],
  controls:[{id:'mode',type:'select',label:'Run with',value:'stream',options:[['stream','graph.stream(stream_mode="messages")'],['invoke','graph.invoke() — no streaming']]}],
  anim(p){
    const nodes=[S0(),N('writer','letter_writer (LLM)',300,190,'llm'),N('ui','Banking app screen',620,190,'ui'),END_(300,325)];
    const edges=[E('start','writer'),E('writer','ui',{label:'chunks'}),E('writer','end')];
    const toks=['Dear',' Ravi,',' your',' ₹5,00,000',' loan',' is',' approved',' at',' 11.5%.'];
    const f=flow({screen:''});
    f.s('start',null,'Decision = approved → write the letter');
    if(p.mode==='stream'){
      f.s('writer','start>writer','LLM starts generating…',null,{pk:'decision'});
      let acc=''; toks.forEach((t,i)=>{acc+=t; f.s(['writer','ui'],'writer>ui',`chunk ${i+1}: <b>"${t.trim()}"</b> → shown immediately`,{screen:acc},{pk:t.trim()});});
      f.s('end','writer>end','Stream done — Ravi was reading from the first word');
    } else {
      f.s('writer','start>writer','Generating… <b>screen is blank</b>',null,{pk:'decision'})
       .s('writer',null,'Still generating… Ravi waits')
       .s(['writer','ui'],'writer>ui','Whole letter arrives <b>at once</b>',{screen:toks.join('')},{pk:'full letter'})
       .s('end','writer>end','Done — but Ravi waited for all of it');
    }
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`# graph = compiled loan graph whose last node calls the LLM (letter_writer)
inputs = {"messages": [("user", "Write Ravi's approval letter")]}

# 1) Token-by-token
for chunk, metadata in graph.stream(inputs, stream_mode="messages"):
    if metadata["langgraph_node"] == "letter_writer":
        print(chunk.content, end="", flush=True)

# 2) One update per finished node (great for progress bars)
for update in graph.stream(inputs, stream_mode="updates"):
    print(update)            # {'kyc_agent': {...}}, {'credit_agent': {...}}, ...

# 3) Full state after every step
for state in graph.stream(inputs, stream_mode="values"):
    print(len(state["messages"]))`,
  output:`Dear Ravi, your ₹5,00,000 loan is approved at 11.5%.   (printed word by word)
{'kyc_agent': {...}}
{'credit_agent': {...}}`,
  takeaway:'stream() shows results as they are produced instead of waiting for the end.'
});

T.push({
  title:'Subgraphs',
  what:["A <b>subgraph</b> is a complete compiled graph used as a single node in another graph.", "The parent graph sees it as one step; inside, the subgraph runs its own nodes.", "Parent and subgraph share state keys, so results flow back automatically."],
  why:["Reuse the same workflow in many places.", "Keep large systems organised into small parts owned by different teams."],
  explain:"A subgraph is a complete graph that is used inside another graph as if it were a single node. The bigger graph does not care about the steps inside; it just runs the subgraph and receives its result through shared state keys. This lets you build a workflow once, test it on its own, and reuse it in many larger workflows.",
  definition:[{"term": "Subgraph", "text": "A subgraph is a complete, compiled graph that is used as a single node inside another graph. The parent graph runs it as one step, while the subgraph internally runs its own nodes and edges."}],
  traits:[{"group": null, "items": ["A subgraph is encapsulated, which means the parent graph does not need to know about its internal steps.", "A subgraph is reusable, so the same workflow can be added to many different parent graphs.", "The parent and the subgraph communicate through shared state keys.", "A subgraph can be built and tested on its own before it is added to a larger system.", "Subgraphs can be nested, which means a subgraph can also contain its own subgraphs."]}],
  example:["The bank builds one <b>KYC subgraph</b>: PAN check → Aadhaar check → address check.", "The loan graph adds it as a single node called <b>kyc</b>.", "When it finishes, it returns <b>kyc_status</b> to the loan graph.", "The same subgraph is reused for credit cards and new accounts."],
  controls:[{id:'kyc',type:'select',label:'Aadhaar check',value:'pass',options:[['pass','Matches PAN name'],['fail','Name mismatch']]}],
  anim(p){
    const ok=p.kyc==='pass';
    const nodes=[S0(50,190),N('pan','pan_check',205,190,'tool'),N('aadhaar','aadhaar_check',375,190,'tool'),N('addr','address_check',545,190,'tool'),N('next','credit_assessment',735,120),N('rej','reject_kyc',735,280)];
    const edges=[E('start','pan'),E('pan','aadhaar'),E('aadhaar','addr'),E('addr','next',{label:'verified'}),E('addr','rej',{label:'failed'})];
    const groups=[{x:125,y:130,w:500,h:120,label:'KYC SUBGRAPH (compiled StateGraph)'}];
    const f=flow({customer:'Ravi',kyc_status:'',checks:[]});
    f.s('start',null,'Parent graph runs node <b>kyc</b> = the KYC subgraph')
     .s('pan','start>pan','Inside subgraph: PAN ABCDE1234F valid ✓',{checks:['PAN ✓']},{pk:'PAN'})
     .s('aadhaar','pan>aadhaar',ok?'Aadhaar OTP ✓ — name matches':'Aadhaar name ≠ PAN name ✗',{checks:['PAN ✓',ok?'Aadhaar ✓':'Aadhaar ✗']},{pk:'Aadhaar'})
     .s('addr','aadhaar>addr','Address check done → subgraph returns <b>kyc_status</b>',{checks:['PAN ✓',ok?'Aadhaar ✓':'Aadhaar ✗','Address ✓'],kyc_status:ok?'verified':'failed'},{pk:'status'});
    if(ok) f.s('next','addr>next','Parent continues to <b>credit_assessment</b>',null,{pk:'verified'});
    else f.s('rej','addr>rej','Parent routes to <b>reject_kyc</b>',null,{pk:'failed'});
    return {nodes,edges,groups,steps:f.steps};
  },
  code:String.raw`from typing import Literal, TypedDict
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):
    customer: str
    kyc_status: str

# ---- KYC subgraph (reusable) ----
def pan_check(s):     return {}
def aadhaar_check(s): return {}
def address_check(s): return {"kyc_status": "verified"}

kyc = StateGraph(LoanState)
kyc.add_node("pan_check", pan_check)
kyc.add_node("aadhaar_check", aadhaar_check)
kyc.add_node("address_check", address_check)
kyc.add_edge(START, "pan_check")
kyc.add_edge("pan_check", "aadhaar_check")
kyc.add_edge("aadhaar_check", "address_check")
kyc.add_edge("address_check", END)
kyc_graph = kyc.compile()

# ---- Parent loan graph ----
def after_kyc(s) -> Literal["credit_assessment", "reject_kyc"]:
    return "credit_assessment" if s["kyc_status"] == "verified" else "reject_kyc"

def credit_assessment(s): return {}
def reject_kyc(s):        return {}

loan = StateGraph(LoanState)
loan.add_node("kyc", kyc_graph)                       # compiled graph as a node
loan.add_node("credit_assessment", credit_assessment)
loan.add_node("reject_kyc", reject_kyc)
loan.add_edge(START, "kyc")
loan.add_conditional_edges("kyc", after_kyc)
loan.add_edge("credit_assessment", END)
loan.add_edge("reject_kyc", END)

print(loan.compile().invoke({"customer": "Ravi"}))`,
  output:`{'customer': 'Ravi', 'kyc_status': 'verified'}`,
  takeaway:'Build large graphs from small, reusable graphs like KYC.'
});

T.push({
  title:'Error Handling & Retry Mechanisms',
  what:["<b>RetryPolicy</b> automatically runs a node again when it raises an error.", "It waits between attempts and increases the wait each time (<b>backoff</b>: 1 s, 2 s, 4 s).", "<code class=\"i\">max_attempts</code> limits how many times it tries.", "If every attempt fails, the error is raised so you can handle it with a <b>fallback</b>."],
  why:["External APIs often fail for a moment (timeouts, rate limits).", "The workflow recovers by itself instead of crashing."],
  explain:"External services sometimes fail for a moment — a timeout or a busy server. Instead of crashing, LangGraph can retry the failing node automatically using a RetryPolicy. It waits a little before each new attempt and waits longer each time. If the node still fails after the maximum number of attempts, you catch the error and run a safe fallback path.",
  definition:[{"term": "Error handling", "text": "Error handling is the practice of managing failures in a workflow so that the program does not crash. It decides what should happen when a step fails, such as trying again or switching to a safe alternative."}, {"term": "Retry mechanism", "text": "A retry mechanism automatically runs a failed step again after a short wait. In LangGraph this is done with a RetryPolicy, which controls how many times to retry and how long to wait between attempts."}],
  traits:[{"group": null, "items": ["A RetryPolicy is attached to a node using the retry_policy parameter in add_node().", "The max_attempts setting defines the maximum number of times the node will be tried.", "Backoff means the waiting time becomes longer after every failed attempt.", "A retry policy can be configured to retry only certain types of errors, such as timeouts.", "When all retries fail, a fallback path is used so the request is handled safely instead of being lost."]}],
  example:["The credit check calls the <b>CIBIL credit bureau API</b>.", "It times out twice; RetryPolicy waits and tries again.", "The <b>third attempt succeeds</b> and the flow continues.", "If all 3 fail, the application goes to <b>manual review</b> instead of being lost."],
  controls:[{id:'fails',type:'range',label:'Credit bureau failures',min:0,max:4,step:1,value:2}],
  anim(p){
    const fails=+p.fails, max=3;
    const nodes=[S0(60),N('call','credit_check',270,190,'tool'),N('retry','RetryPolicy: wait',270,325),N('risk','assess_risk',520,190,'llm'),N('fallback','manual_review',560,325,'human'),END_(800)];
    const edges=[E('start','call'),E('call','retry',{curve:24,label:'error'}),E('retry','call',{curve:24,label:'retry'}),E('call','risk',{label:'success'}),E('risk','end'),E('retry','fallback',{label:'all failed'}),E('fallback','end')];
    const f=flow({customer:'Ravi',attempt:0,errors:[],credit_score:null,route:null});
    f.s('start',null,'RetryPolicy(max_attempts=3, initial_interval=1, backoff_factor=2)');
    const errs=[];
    for(let a=1;a<=max;a++){
      f.s('call',a===1?'start>call':'retry>call',`Attempt <b>${a}/3</b>: call CIBIL API`,{attempt:a},{pk:a===1?'PAN':'retry'});
      if(a<=fails){
        errs.push(`attempt ${a}: TimeoutError`);
        if(a<max){ f.s('retry','call>retry',`✕ Timeout → wait <b>${2**(a-1)} s</b>`,{errors:errs.slice()},{pk:'Timeout'}); continue; }
        f.s('retry','call>retry','✕ Failed 3/3 times',{errors:errs.slice()},{pk:'Timeout'})
         .s('fallback','retry>fallback','Fallback: route application to <b>manual review</b> (not lost)',{route:'manual_review'},{pk:'fallback'})
         .s('end','fallback>end','Officer will check the score manually',null,{pk:'queued'});
        break;
      }
      f.s('risk','call>risk','✓ Score <b>780</b> received',{credit_score:780,route:'assess_risk'},{pk:'780'})
       .s('end','risk>end','Workflow continues normally',null,{pk:'risk low'});
      break;
    }
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`import requests
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.types import RetryPolicy

class LoanState(TypedDict):
    pan: str
    credit_score: int
    route: str

def credit_check(state: LoanState) -> dict:
    r = requests.get("https://bureau.example.com/score",
                     params={"pan": state["pan"]}, timeout=5)
    r.raise_for_status()                        # raises -> RetryPolicy retries
    return {"credit_score": r.json()["score"]}

builder = StateGraph(LoanState)
builder.add_node("credit_check", credit_check,
                 retry_policy=RetryPolicy(max_attempts=3, initial_interval=1.0,
                                          backoff_factor=2.0))
builder.add_edge(START, "credit_check")
builder.add_edge("credit_check", END)
graph = builder.compile()

try:
    result = graph.invoke({"pan": "ABCDE1234F"})
except Exception:                               # still failing after 3 tries
    result = {"route": "manual_review"}         # safe fallback
print(result)`,
  output:`attempt 1: Timeout  → wait 1 s
attempt 2: Timeout  → wait 2 s
attempt 3: 200 OK   → {'pan': 'ABCDE1234F', 'credit_score': 780}`,
  takeaway:'RetryPolicy handles temporary failures; a fallback handles permanent ones.'
});

/* =================== MODULE 5 — CHATBOT DEVELOPMENT =================== */
T.push({
  title:'Building a Chatbot using LangGraph',
  what:["<b>MessagesState</b> is a ready-made state with a messages list and an append reducer.", "A single chat node sends the <b>full message history</b> to the LLM and adds its reply.", "A <b>checkpointer</b> with a <code class=\"i\">thread_id</code> saves the conversation between calls."],
  why:["Chatbots are the most common type of LLM application.", "This simple graph is the base for adding tools, memory and UI later."],
  explain:"A chatbot in LangGraph is a small graph with one main node. The state is MessagesState, which is simply a list of chat messages that keeps growing. On every user message, the node sends the full history to the LLM and adds the reply to the list. A checkpointer saves this list per thread_id, so the bot remembers the whole conversation.",
  definition:[{"term": "LangGraph chatbot", "text": "A LangGraph chatbot is a graph that keeps the conversation as a list of messages in its state. For every new user message, an LLM node reads the full history and adds a reply to the list."}],
  traits:[{"group": null, "items": ["It uses MessagesState, which is a built-in state that contains a list called messages.", "The add_messages reducer adds every new message to the end of the conversation.", "The full history is sent to the language model, so the chatbot understands the context.", "A checkpointer and a thread_id save each conversation separately.", "The basic chatbot can later be extended with tools, long-term memory or a user interface."]}],
  example:["Ravi writes <b>\"I'm Ravi, loan ID LN-5001\"</b>.", "The bot replies and the checkpointer saves both messages.", "Next he asks <b>\"When is my next EMI for it?\"</b>", "The bot loads the history, understands \"it\" = LN-5001 and answers correctly."],
  controls:[{id:'name',type:'text',label:'Customer name',value:'Ravi'}],
  anim(p){
    const nm=(p.name||'Ravi').trim()||'Ravi', e=esc(nm);
    const nodes=[S0(70,190),N('chat','loan_bot (LLM)',330,190,'llm'),N('mem','InMemorySaver',330,325,'data'),END_(620)];
    const edges=[E('start','chat'),E('mem','chat',{curve:26,label:'load'}),E('chat','mem',{curve:26,label:'save'}),E('chat','end')];
    const m1=[`Human: I'm ${nm}, loan ID LN-5001`], m2=m1.concat(`AI: Hi ${nm}! Noted LN-5001.`);
    const f=flow({thread_id:'LN-5001',messages:m1});
    f.s('start',null,`Turn 1 → <b>"I'm ${e}, loan ID LN-5001"</b>`)
     .s('chat',['start>chat','mem>chat'],'Checkpointer loads history: <b>empty</b>',null,{pk:'msg'})
     .s('chat',null,`Bot: <b>"Hi ${e}! Noted LN-5001."</b>`,{messages:m2})
     .s(['end','mem'],['chat>end','chat>mem'],'Reply sent; 2 messages saved',null,{pk:'2 msgs'});
    const m3=m2.concat('Human: When is my next EMI for it?'), m4=m3.concat('AI: Your next EMI for LN-5001 (₹16,607) is due on 5 Dec.');
    f.s('start',null,'Turn 2 → <b>"When is my next EMI for it?"</b>',{messages:['Human: When is my next EMI for it?']})
     .s('chat',['start>chat','mem>chat'],'Loads previous messages — "it" = LN-5001',{messages:m3},{pk:'history'})
     .s('chat',null,'Bot: <b>"Your next EMI for LN-5001 (₹16,607) is due on 5 Dec."</b>',{messages:m4})
     .s(['end','mem'],['chat>end','chat>mem'],'Reply sent; 4 messages saved',null,{pk:'4 msgs'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, MessagesState, START, END
from langgraph.checkpoint.memory import InMemorySaver

llm = ChatOpenAI(model="gpt-4o-mini")
SYSTEM = ("system", "You are a helpful loan support assistant for Smart Bank.")

def loan_bot(state: MessagesState):
    return {"messages": [llm.invoke([SYSTEM] + state["messages"])]}   # full history

builder = StateGraph(MessagesState)
builder.add_node("loan_bot", loan_bot)
builder.add_edge(START, "loan_bot")
builder.add_edge("loan_bot", END)
chatbot = builder.compile(checkpointer=InMemorySaver())

config = {"configurable": {"thread_id": "LN-5001"}}
while True:
    msg = input("You: ")
    if msg.lower() in ("exit", "quit"):
        break
    out = chatbot.invoke({"messages": [("user", msg)]}, config)
    print("Bot:", out["messages"][-1].content)`,
  output:`You: I'm Ravi, loan ID LN-5001
Bot: Hi Ravi! Noted LN-5001. How can I help?
You: When is my next EMI for it?
Bot: Your next EMI for LN-5001 is due on 5 December.`,
  takeaway:'MessagesState + one LLM node + a checkpointer = a chatbot with memory.'
});

T.push({
  title:'Persistence in LangGraph / Time Travel',
  what:["With a checkpointer, LangGraph saves a <b>checkpoint</b> (snapshot of the state) after every step.", "<code class=\"i\">get_state_history()</code> lists all saved checkpoints of a thread.", "<b>Replay</b>: run again from any checkpoint.", "<b>Fork</b>: change the state at a checkpoint with <code class=\"i\">update_state()</code> and continue on a new branch."],
  why:["Resume after a crash without starting over.", "Fix wrong data or debug a step while keeping the full history."],
  explain:"When a graph has a checkpointer, it saves a snapshot of the state after every single step. These snapshots are called checkpoints. You can list them, go back to any one of them, and run again from that point. You can also change the data at an old checkpoint and continue on a new branch — this is called time travel, and it is very useful for fixing mistakes and debugging.",
  definition:[{"term": "Persistence", "text": "Persistence is the automatic saving of the graph's state after every step. Each saved snapshot is called a checkpoint and is stored by a checkpointer."}, {"term": "Time travel", "text": "Time travel is the ability to go back to an earlier checkpoint and continue from there. You can replay the run from that point or change the data and create a new branch of execution."}],
  traits:[{"group": null, "items": ["A checkpoint contains the full state and the name of the next node that should run.", "Checkpoints are saved automatically after every step once a checkpointer is added at compile time.", "The get_state_history() method lists all the checkpoints of a thread from newest to oldest.", "Replaying means running the graph again from a chosen checkpoint using its configuration.", "Forking means changing the state of an old checkpoint with update_state() and continuing on a new path."]}],
  example:["Ravi's income was typed as <b>₹40,000</b> by mistake, so the loan was rejected.", "The officer rewinds to the first checkpoint.", "He corrects the income to <b>₹85,000</b> with update_state().", "The re-run is <b>approved</b>; the old run stays in history for audit."],
  controls:[{id:'mode',type:'select',label:'After the first run',value:'fork',options:[['none','Just run'],['replay','Replay from CP2'],['fork','Fork CP1 with income = ₹85,000']]}],
  hint:'Click any checkpoint chip to restore that state.',
  anim(p){
    const nodes=[S0(),N('emi','calculate_emi',320,190),N('decide','decide',570,190,'llm'),END_(800)];
    const edges=[E('start','emi'),E('emi','decide'),E('decide','end')];
    const f=flow({income:40000,emi:null,decision:''});
    f.s('start',null,'invoke({"income": 40000}) — typo! (real income ₹85,000)',null,{cp:'CP1 · input'})
     .s('emi','start>emi','EMI ₹16,607 computed → checkpoint',{emi:16607},{pk:'income',cp:'CP2 · emi'})
     .s('decide','emi>decide','EMI is 42% of income → <b>rejected</b>',{decision:'rejected'},{pk:'emi',cp:'CP3 · decided'})
     .s('end','decide>end','Run finished — 3 checkpoints saved',null,{pk:'state'});
    if(p.mode==='replay'){
      f.s('emi',null,'get_state_history() → pick <b>CP2</b> (next = decide)',{decision:''})
       .s('decide','emi>decide','invoke(None, CP2.config) → only <b>decide</b> re-runs (same data → same result)',{decision:'rejected'},{pk:'replay',cp:'CP4 · replay'})
       .s('end','decide>end','Replay is useful for debugging a step',null,{pk:'state'});
    } else if(p.mode==='fork'){
      f.s('start',null,'update_state(CP1.config, {"income": 85000}) → <b>new branch</b>',{income:85000,emi:null,decision:''},{cp:'CP4 · fork'})
       .s('emi','start>emi','EMI ₹16,607 recomputed',{emi:16607},{pk:'income',cp:'CP5 · emi'})
       .s('decide','emi>decide','EMI is 20% of income → <b>approved</b> ✓',{decision:'approved'},{pk:'emi',cp:'CP6 · decided'})
       .s('end','decide>end','Fork done — the original rejected run stays in history for audit',null,{pk:'state'});
    }
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from langgraph.checkpoint.memory import InMemorySaver

graph = builder.compile(checkpointer=InMemorySaver())   # START -> calculate_emi -> decide -> END
config = {"configurable": {"thread_id": "LN-5001"}}
graph.invoke({"income": 40000}, config)                 # typo -> rejected

# 1) Every checkpoint, newest first
history = list(graph.get_state_history(config))
for snap in history:
    print(snap.next, snap.values)

# 2) Replay from the checkpoint just before "decide"
before_decide = next(s for s in history if s.next == ("decide",))
graph.invoke(None, before_decide.config)

# 3) Fork: fix the income before "calculate_emi", then continue
before_emi = next(s for s in history if s.next == ("calculate_emi",))
fork_config = graph.update_state(before_emi.config, {"income": 85000})
print(graph.invoke(None, fork_config))`,
  output:`() {'income': 40000, 'emi': 16607, 'decision': 'rejected'}
('decide',) {'income': 40000, 'emi': 16607}
('calculate_emi',) {'income': 40000}
...
{'income': 85000, 'emi': 16607, 'decision': 'approved'}`,
  takeaway:'Every step is saved, so you can rewind, fix data and re-run any application.'
});

T.push({
  title:'Building a Chatbot with UI using LangGraph & Streamlit',
  what:["<b>Streamlit</b> is a Python library that turns a script into a web page.", "<code class=\"i\">st.chat_input</code> shows a message box; <code class=\"i\">st.chat_message</code> shows chat bubbles.", "<code class=\"i\">st.session_state</code> keeps data between reruns, because Streamlit re-runs the script on every action.", "The LangGraph chatbot runs behind the page; its reply is streamed with <code class=\"i\">st.write_stream</code>."],
  why:["Build a usable chat UI quickly without HTML or JavaScript.", "An easy way to demo and share an agent."],
  explain:"Streamlit is a Python library that creates a web page from a normal Python script, without HTML or JavaScript. It gives ready chat components: a text box for the user and bubbles for messages. Streamlit re-runs the script on every action, so the chat history is kept in session_state. The LangGraph chatbot runs behind the page and its reply is streamed into the chat.",
  definition:[{"term": "Streamlit", "text": "Streamlit is an open-source Python framework that turns a normal Python script into a web application. It provides ready-made components such as text inputs, buttons and chat messages without writing HTML or JavaScript."}, {"term": "LangGraph + Streamlit", "text": "LangGraph + Streamlit is a setup where Streamlit provides the chat page that the user sees, while the LangGraph chatbot runs in the background. The user's message is sent to the graph and the reply is displayed in the chat."}],
  traits:[{"group": null, "items": ["Streamlit apps are written completely in Python, so no front-end knowledge is needed.", "Streamlit re-runs the entire script every time the user interacts with the page.", "The st.session_state object keeps data, such as chat history, between these re-runs.", "The st.chat_input and st.chat_message components create a ready-made chat interface.", "The st.write_stream function displays the language model's reply word by word as it is generated."]}],
  example:["The bank creates a <b>Smart Bank Loan Assistant</b> page.", "Ravi types <b>\"Can I prepay my loan?\"</b>", "The message goes to the LangGraph bot with his thread_id.", "The reply streams into a chat bubble and is saved in session_state."],
  controls:[{id:'q',type:'text',label:'Message typed in the UI',value:'Can I prepay my loan?'}],
  anim(p){
    const q=p.q||'Hello', e=esc(q);
    const nodes=[N('user','Ravi',70,190,'human'),N('input','st.chat_input',260,90,'ui'),N('session','st.session_state',260,300,'data'),N('graph','loan_bot.stream()',500,90,'llm'),N('ckpt','checkpointer',500,300,'data'),N('msg','st.chat_message',735,190,'ui')];
    const edges=[E('user','input'),E('input','session',{label:'append'}),E('input','graph'),E('graph','ckpt',{curve:20}),E('ckpt','graph',{curve:20}),E('graph','msg',{label:'tokens'}),E('msg','session',{label:'append reply'}),E('msg','user',{label:'rendered'})];
    const reply='Yes — prepay anytime after 6 EMIs with no charges.';
    const f=flow({history:[],screen:''});
    f.s('user',null,`Ravi types: <b>"${e}"</b>`)
     .s('input','user>input','st.chat_input returns the text; Streamlit reruns the script',null,{pk:'prompt'})
     .s('session','input>session','Saved in <b>st.session_state.history</b>',{history:['user: '+q]},{pk:'append'})
     .s('graph','input>graph','LangGraph bot called with thread_id = LN-5001',null,{pk:'prompt'})
     .s(['ckpt','graph'],'ckpt>graph','Checkpointer loads earlier turns',null,{pk:'history'})
     .s(['graph','msg'],'graph>msg','<b>st.write_stream</b> renders tokens as they arrive…',{screen:'Yes — prepay anytime…'},{pk:'tokens'})
     .s(['graph','msg'],'graph>msg','…until the reply is complete',{screen:reply},{pk:'tokens'})
     .s('ckpt','graph>ckpt','Checkpointer saves the new turn',null,{pk:'save'})
     .s('session','msg>session','Reply added to session_state',{history:['user: '+q,'assistant: '+reply]},{pk:'reply'})
     .s('user','msg>user','Ravi sees both chat bubbles ✓',null,{pk:'UI'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`# app.py   ->   run:  streamlit run app.py
import streamlit as st
from loan_bot import chatbot          # compiled LangGraph bot with checkpointer

st.title("🏦 Smart Bank Loan Assistant")
config = {"configurable": {"thread_id": "LN-5001"}}

if "history" not in st.session_state:
    st.session_state.history = []

for m in st.session_state.history:            # redraw previous messages
    with st.chat_message(m["role"]):
        st.write(m["content"])

if prompt := st.chat_input("Ask about your loan"):
    st.session_state.history.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.write(prompt)

    with st.chat_message("assistant"):
        reply = st.write_stream(               # live token streaming
            chunk.content
            for chunk, meta in chatbot.stream(
                {"messages": [("user", prompt)]}, config, stream_mode="messages"))
    st.session_state.history.append({"role": "assistant", "content": reply})`,
  output:`$ streamlit run app.py
  Local URL: http://localhost:8501
→ chat page opens; replies stream in word by word`,
  takeaway:'Streamlit gives the LangGraph loan bot a chat UI in about 25 lines.'
});

/* =================== MODULE 6 — PRACTICAL IMPLEMENTATION =================== */
T.push({
  title:'Complete Multi-Agent AI System',
  what:["A <b>multi-agent system</b> uses several specialist agents, each responsible for one job.", "A <b>supervisor</b> decides which agent works next, using <code class=\"i\">Command(goto=...)</code>.", "Agents can run in <b>parallel</b>, be chosen by <b>conditions</b> and <b>repeat</b> work to improve it.", "All agents read and write one shared state."],
  why:["Focused agents give more accurate results than one agent doing everything.", "New agents can be added without changing the others."],
  explain:"A multi-agent system splits a big job among several specialist agents, each focused on one task. A supervisor agent coordinates them: it decides who works next, can send several agents in parallel, chooses paths based on results and can send work back for improvement. All agents share one state, so each can see what the others have produced.",
  definition:[{"term": "Multi-agent system", "text": "A multi-agent system is an application in which several specialised AI agents work together on one larger task. A supervisor coordinates them, and all agents share the same state."}],
  traits:[{"group": null, "items": ["Each agent has one clear responsibility, which makes it more accurate at its own task.", "A supervisor decides which agent should work next, often by using Command(goto=...).", "Independent agents can run in parallel to save time.", "Work can be sent back to an agent for improvement, which creates an iterative quality loop.", "Because the state is shared, every agent can see the results produced by the other agents."]}],
  example:["The supervisor sends the application to the <b>KYC agent</b> first.", "It then sends the <b>Credit</b> and <b>Income</b> agents in parallel.", "The <b>Risk agent</b> decides; the <b>Letter agent</b> writes the letter.", "The <b>Compliance agent</b> asks for one revision before the final letter is sent."],
  controls:[{id:'who',type:'select',label:'Applicant',value:'ravi',options:[['ravi','Ravi — score 780 (low risk)'],['karan','Karan — score 610 (high risk)']]},{id:'rev',type:'select',label:'Compliance review',value:'revise',options:[['ok','Approves first letter'],['revise','Asks for one revision']]}],
  anim(p){
    const good=p.who==='ravi', nm=good?'Ravi':'Karan';
    const nodes=[S0(60,190),N('sup','Supervisor',400,190,'super'),N('kyc','KYC agent',190,60),N('credit','Credit agent',400,55,'tool'),N('income','Income agent',610,60),N('risk','Risk agent',640,190,'llm'),N('letter','Letter agent',610,320,'llm'),N('comp','Compliance agent',190,320,'human'),END_(400,335,'Decision')];
    const edges=[E('start','sup')];
    ['kyc','credit','income','risk','letter','comp'].forEach(a=>edges.push(E('sup',a,{curve:14}),E(a,'sup',{curve:14})));
    edges.push(E('sup','end',{label:'FINISH'}));
    const f=flow({customer:nm,kyc:'',credit_score:null,income:null,risk:'',decision:'',letter:'',compliance_ok:false});
    f.s('start',null,`Application: <b>${nm} · ₹5,00,000</b>`)
     .s('sup','start>sup','Supervisor: no KYC yet → assign KYC agent',null,{pk:'task'})
     .s('kyc','sup>kyc','KYC agent verifies PAN + Aadhaar',null,{pk:'goto kyc'})
     .s('sup','kyc>sup','KYC done → state updated',{kyc:'verified'},{pk:'verified'})
     .s(['credit','income'],['sup>credit','sup>income'],'Supervisor sends <b>two agents in parallel</b>: <code class="i">Command(goto=["credit_agent","income_agent"])</code>',null,{pk:'parallel'})
     .s('sup',['credit>sup','income>sup'],'Both report back',{credit_score:good?780:610,income:good?85000:30000},{pk:'results'})
     .s('risk','sup>risk','Risk agent scores the application',null,{pk:'goto risk'})
     .s('sup','risk>sup',`Risk = <b>${good?'low':'high'}</b> → decision ${good?'approved':'rejected'}`,{risk:good?'low':'high',decision:good?'approved':'rejected'},{pk:good?'low':'high'})
     .s('letter','sup>letter',`<b>Conditional</b>: write ${good?'approval':'rejection'} letter v1`,null,{pk:'goto letter'})
     .s('sup','letter>sup','Letter v1 drafted',{letter:'v1'},{pk:'letter v1'})
     .s('comp','sup>comp','Compliance agent reviews the letter (RBI Key Fact Statement)',null,{pk:'review'});
    if(p.rev==='revise'){
      f.s('sup','comp>sup','Compliance: <b>REVISE</b> — Key Fact Statement missing',{letter:'',compliance_ok:false},{pk:'revise'})
       .s('letter','sup>letter','<b>Iteration</b>: letter agent rewrites with the KFS',null,{pk:'goto letter'})
       .s('sup','letter>sup','Letter v2 drafted',{letter:'v2 (with KFS)'},{pk:'letter v2'})
       .s('comp','sup>comp','Compliance reviews again',null,{pk:'review'});
    }
    f.s('sup','comp>sup','Compliance: <b>APPROVED</b> ✓',{compliance_ok:true},{pk:'ok'})
     .s('end','sup>end',`All done → <b>${good?'approval':'rejection'} letter sent to ${nm}</b>`,null,{pk:'decision'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import Literal, TypedDict
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, START, END
from langgraph.types import Command

llm = ChatOpenAI(model="gpt-4o-mini")
class LoanTeam(TypedDict, total=False):
    customer: str
    kyc: str
    credit_score: int
    income: int
    decision: str
    letter: str
    compliance_ok: bool

def supervisor(s: LoanTeam) -> Command[Literal["kyc_agent", "credit_agent", "income_agent",
                                              "risk_agent", "letter_agent", "compliance_agent", "__end__"]]:
    if not s.get("kyc"):                        return Command(goto="kyc_agent")
    if not s.get("credit_score") or not s.get("income"):
        return Command(goto=["credit_agent", "income_agent"])        # parallel
    if not s.get("decision"):                   return Command(goto="risk_agent")
    if not s.get("letter"):                     return Command(goto="letter_agent")
    if not s.get("compliance_ok"):              return Command(goto="compliance_agent")
    return Command(goto=END)

def kyc_agent(s):    return {"kyc": "verified"}
def credit_agent(s): return {"credit_score": 780}
def income_agent(s): return {"income": 85000}
def risk_agent(s):   return {"decision": "approved" if s["credit_score"] >= 750 else "rejected"}
def letter_agent(s):
    text = llm.invoke(f"Write a {s['decision']} loan letter for {s['customer']} "
                      "including the Key Fact Statement.").content
    return {"letter": text}
def compliance_agent(s):                          # improvement loop
    ok = "Key Fact Statement" in s["letter"]
    return {"compliance_ok": ok, "letter": s["letter"] if ok else ""}

builder = StateGraph(LoanTeam)
builder.add_node("supervisor", supervisor)
for name, fn in [("kyc_agent", kyc_agent), ("credit_agent", credit_agent),
                 ("income_agent", income_agent), ("risk_agent", risk_agent),
                 ("letter_agent", letter_agent), ("compliance_agent", compliance_agent)]:
    builder.add_node(name, fn)
    builder.add_edge(name, "supervisor")            # every agent reports back
builder.add_edge(START, "supervisor")
team = builder.compile()

result = team.invoke({"customer": "Ravi"}, {"recursion_limit": 30})
print(result["decision"], result["compliance_ok"])`,
  output:`approved True
(letter contains the Key Fact Statement; audit trail: kyc → credit+income → risk → letter → compliance)`,
  takeaway:'A supervisor coordinates specialist agents — in parallel, by condition and in loops.'
});

/* =================== MODULE 7 — ADVANCED AGENTIC AI =================== */
T.push({
  title:'Asynchronous & Bidirectional Communication',
  what:["<b>Synchronous</b>: each agent waits for the previous agent to finish.", "<b>Asynchronous</b>: agents written with <code class=\"i\">async def</code> work at the same time while others wait on slow calls.", "<b>Bidirectional</b>: agents send information both ways — share findings and ask follow-up questions.", "<code class=\"i\">get_stream_writer()</code> lets an agent send live progress messages while it is still running."],
  why:["Overlapping slow work makes the whole workflow faster.", "Agents can react early to each other's findings."],
  explain:"In synchronous execution, each agent must wait for the previous one to finish before it starts. In asynchronous execution, agents run at the same time, and while one waits for a slow service, others keep working. Bidirectional communication means agents can both send findings and ask each other questions while they work. Together this makes multi-agent workflows faster and smarter.",
  definition:[{"term": "Asynchronous communication", "text": "Asynchronous communication means agents can run at the same time without waiting for each other. While one agent is waiting for a slow service, other agents continue their work."}, {"term": "Bidirectional communication", "text": "Bidirectional communication means information flows in both directions between agents. An agent can send its findings to another agent and also receive questions or requests back from it."}],
  traits:[{"group": "Asynchronous", "items": ["Asynchronous nodes are written with async def and use await for slow operations.", "Several agents can overlap in time, so the total execution time becomes shorter.", "The graph can be run asynchronously with ainvoke() or astream()."]}, {"group": "Bidirectional", "items": ["Agents can share early findings with other agents before their own work is finished.", "Agents can ask follow-up questions and receive answers while the workflow is running.", "Live progress messages can be sent from inside a node using get_stream_writer()."]}],
  example:["The <b>Credit</b> and <b>Fraud</b> agents start together.", "The Fraud agent sends an <b>early warning</b> to the Risk agent while Credit is still working.", "The Risk agent asks Fraud to re-check the device, and Fraud replies.", "Total time is <b>2.0 s instead of 3.6 s</b>."],
  controls:[{id:'mode',type:'select',label:'Execution',value:'async',options:[['async','Asynchronous (agents talk while working)'],['sync','Synchronous (one after another)']]}],
  anim(p){
    const nodes=[N('credit','Credit agent',150,90,'tool'),N('fraud','Fraud agent',150,300),N('risk','Risk agent',470,190,'llm'),N('dash','Officer dashboard',760,190,'ui')];
    const edges=[E('credit','risk'),E('fraud','risk',{curve:22,label:'finding'}),E('risk','fraud',{curve:22,label:'question'}),E('risk','dash',{label:'live updates'})];
    const f=flow({mode:p.mode,elapsed_s:0,messages:[]});
    const msgs=[]; const add=m=>{msgs.push(m);return {messages:msgs.slice()};};
    if(p.mode==='async'){
      f.s(['credit','fraud'],null,'Both agents start <b>at the same time</b> (async)',{elapsed_s:0})
       .s(['credit','fraud','risk'],'fraud>risk','Fraud → Risk: <b>"New device login 2 days ago"</b> — credit agent still working',Object.assign(add('fraud→risk: new device login'),{elapsed_s:0.8}),{pk:'early finding'})
       .s(['risk','dash'],'risk>dash','Risk streams a live update to the officer',add('risk→dashboard: checking device'),{pk:'update'})
       .s(['fraud','risk','credit'],'risk>fraud','Risk → Fraud: <b>"Re-check device history"</b> (two-way)',add('risk→fraud: re-check device'),{pk:'question'})
       .s(['fraud','risk','credit'],'fraud>risk','Fraud → Risk: <b>"Device registered by customer ✓"</b>',Object.assign(add('fraud→risk: device ok'),{elapsed_s:1.6}),{pk:'answer'})
       .s('risk','credit>risk','Credit agent finishes: CIBIL 780',Object.assign(add('credit→risk: score 780'),{elapsed_s:2.0}),{pk:'780'})
       .s(['risk','dash'],'risk>dash','Risk = low → dashboard updated. Total <b>2.0 s</b>',{elapsed_s:2.0,risk:'low'},{pk:'risk low'});
    } else {
      f.s('credit',null,'Credit agent runs alone…',{elapsed_s:0})
       .s('risk','credit>risk','Credit done after 2.0 s → Risk waits',Object.assign(add('credit→risk: score 780'),{elapsed_s:2.0}),{pk:'780'})
       .s('fraud',null,'Only now Fraud agent starts')
       .s('risk','fraud>risk','Fraud done after 1.6 s more',Object.assign(add('fraud→risk: device ok'),{elapsed_s:3.6}),{pk:'device ok'})
       .s(['risk','dash'],'risk>dash','Risk = low. Total <b>3.6 s</b>, no early warnings, no follow-up questions',{elapsed_s:3.6,risk:'low'},{pk:'risk low'});
    }
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`import asyncio
import operator
from typing import Annotated, TypedDict
from langgraph.config import get_stream_writer
from langgraph.graph import StateGraph, START, END

class LoanState(TypedDict):
    customer: str
    findings: Annotated[list[str], operator.add]
    risk: str

async def fraud_agent(state: LoanState):
    writer = get_stream_writer()                     # send live messages
    await asyncio.sleep(0.8)                         # non-blocking wait
    writer({"from": "fraud_agent", "msg": "new device login 2 days ago"})
    await asyncio.sleep(0.8)
    writer({"from": "fraud_agent", "msg": "device registered by customer"})
    return {"findings": ["fraud: clear"]}

async def credit_agent(state: LoanState):
    await asyncio.sleep(2.0)                         # slow bureau call
    return {"findings": ["credit: 780"]}

async def risk_agent(state: LoanState):
    return {"risk": "low" if "fraud: clear" in state["findings"] else "high"}

b = StateGraph(LoanState)
b.add_node("fraud_agent", fraud_agent)
b.add_node("credit_agent", credit_agent)
b.add_node("risk_agent", risk_agent)
b.add_edge(START, "fraud_agent")                     # both start together
b.add_edge(START, "credit_agent")
b.add_edge(["fraud_agent", "credit_agent"], "risk_agent")
b.add_edge("risk_agent", END)
graph = b.compile()

async def main():
    async for mode, chunk in graph.astream({"customer": "Ravi"},
                                           stream_mode=["custom", "updates"]):
        print(mode, chunk)

asyncio.run(main())`,
  output:`custom  {'from': 'fraud_agent', 'msg': 'new device login 2 days ago'}
custom  {'from': 'fraud_agent', 'msg': 'device registered by customer'}
updates {'fraud_agent': {'findings': ['fraud: clear']}}
updates {'credit_agent': {'findings': ['credit: 780']}}
updates {'risk_agent': {'risk': 'low'}}          (total ≈ 2.0 s, not 3.6 s)`,
  takeaway:'Async agents work together and talk both ways, so decisions come faster.'
});

T.push({
  title:'Supervisor Architecture',
  what:["A <b>supervisor</b> is an agent that manages other agents instead of doing the work itself.", "It reads the request and decides <b>which worker agents</b> are needed.", "It <b>assigns</b> one task at a time, <b>collects</b> the result and <b>decides</b> the next action.", "Workers always report back to the supervisor; they do not call each other."],
  why:["Only the needed agents run, so no work is wasted.", "One central place controls the flow, which makes it easy to audit."],
  explain:"In a supervisor architecture, one central agent acts like a team manager. It reads the incoming request, decides which worker agents are actually needed, and gives them tasks one by one. Each worker reports its result back to the supervisor, which then decides the next action or finishes. Workers never talk to each other directly, so the flow stays simple and controlled.",
  definition:[{"term": "Supervisor architecture", "text": "A supervisor architecture is a multi-agent design in which one central supervisor agent manages several worker agents. The supervisor assigns tasks, collects the results and decides what should happen next until the request is complete."}],
  traits:[{"group": null, "items": ["All routing decisions are made by one central supervisor, which keeps the control in one place.", "Worker agents always report their results back to the supervisor and do not talk to each other directly.", "The supervisor calls only the workers that are needed for the current request.", "The supervisor often uses an LLM with structured output to choose the next worker.", "When nothing more is needed, the supervisor ends the workflow by returning FINISH or END."]}],
  example:["A <b>new loan</b> request needs the KYC, Credit and Risk agents.", "A <b>top-up</b> on an existing loan needs only Credit and Risk.", "An <b>address change</b> needs only the KYC agent.", "Pick a request in the animation and watch the supervisor choose its team."],
  controls:[{id:'req',type:'select',label:'Customer request',value:'new',options:[['new','New personal loan'],['topup','Top-up on existing loan'],['addr','Update address']]}],
  anim(p){
    const nodes=[N('user','Customer request',90,190,'ui'),N('sup','Supervisor',340,190,'super'),N('kyc','KYC agent',620,70),N('credit','Credit agent',620,190,'tool'),N('risk','Risk agent',620,310,'llm'),END_(340,330,'Final response')];
    const edges=[E('user','sup')];['kyc','credit','risk'].forEach(a=>edges.push(E('sup',a,{curve:16}),E(a,'sup',{curve:16})));edges.push(E('sup','end'));
    const R={new:['New personal loan ₹5L',['kyc','credit','risk'],'Approved: ₹5L at 11.5%'],topup:['Top-up ₹1L on LN-5001',['credit','risk'],'Top-up approved: ₹1L'],addr:['Update address',['kyc'],'Address updated ✓']}[p.req];
    const res={kyc:'KYC verified',credit:'CIBIL 780',risk:'risk low'};
    const f=flow({request:R[0],plan:[],results:{}});
    f.s('user',null,`Request: <b>${R[0]}</b>`)
     .s('sup','user>sup',`Supervisor decides the team: <b>${R[1].map(a=>a+'_agent').join(' → ')}</b>`,{plan:R[1].map(a=>a+'_agent')},{pk:'request'});
    const got={};
    R[1].forEach(a=>{
      f.s(a,'sup>'+a,`<b>Assign</b> task to ${a}_agent`,null,{pk:'task'});
      got[a]=res[a];
      f.s('sup',a+'>sup',`<b>Collect</b> result: ${res[a]} → decide next`,{results:clone(got)},{pk:res[a]});
    });
    f.s('end','sup>end',`Nothing left → FINISH. <b>${R[2]}</b>`,{final:R[2]},{pk:'response'});
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`from typing import Literal, TypedDict
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, MessagesState, START
from langgraph.types import Command

llm = ChatOpenAI(model="gpt-4o-mini")
class Route(TypedDict):                           # supervisor's structured decision
    next: Literal["kyc_agent", "credit_agent", "risk_agent", "FINISH"]

SYSTEM = ("You supervise a bank loan team: kyc_agent, credit_agent, risk_agent. "
          "Pick only the workers this request needs, one at a time. "
          "Reply FINISH when the request is fully handled.")

def supervisor(state: MessagesState) -> Command[Literal["kyc_agent", "credit_agent", "risk_agent", "__end__"]]:
    route = llm.with_structured_output(Route).invoke(
        [{"role": "system", "content": SYSTEM}] + state["messages"])
    return Command(goto="__end__" if route["next"] == "FINISH" else route["next"])

def make_worker(name: str, job: str):
    def worker(state: MessagesState) -> Command[Literal["supervisor"]]:
        result = llm.invoke([{"role": "system", "content": job}] + state["messages"])
        return Command(goto="supervisor",          # report back to supervisor
                       update={"messages": [{"role": "assistant", "name": name,
                                             "content": result.content}]})
    return worker

builder = StateGraph(MessagesState)
builder.add_node("supervisor", supervisor)
builder.add_node("kyc_agent", make_worker("kyc_agent", "Verify PAN and Aadhaar."))
builder.add_node("credit_agent", make_worker("credit_agent", "Report the CIBIL score."))
builder.add_node("risk_agent", make_worker("risk_agent", "Give a risk level."))
builder.add_edge(START, "supervisor")
team = builder.compile()

team.invoke({"messages": [("user", "Top-up ₹1L on my loan LN-5001")]})`,
  output:`supervisor → credit_agent → supervisor → risk_agent → supervisor → FINISH
(kyc_agent skipped — not needed for a top-up)`,
  takeaway:'The supervisor assigns tasks, collects results and decides the next step.'
});

T.push({
  title:'Multi-Agent Collaboration',
  what:["<b>Collaboration</b> means agents work together on one problem and share their results.", "They share information through a <b>common state</b> that every agent can read.", "An agent can use another agent's output to do its own job better.", "Independent agents give separate answers; collaborating agents produce <b>one combined answer</b>."],
  why:["Real decisions need several viewpoints that depend on each other.", "Prevents conflicting answers."],
  explain:"Collaboration means agents do not just work side by side — they use each other's results. Every agent writes its findings into a shared state that the others can read. An agent can wait for another agent's output and use it in its own work. At the end, a final agent combines everything into one consistent answer instead of several separate ones.",
  definition:[{"term": "Multi-agent collaboration", "text": "Multi-agent collaboration is when several agents work on the same problem and use each other's results. They share information through a common state and together produce one combined answer."}],
  traits:[{"group": null, "items": ["Agents share knowledge by writing their findings to a common state that every agent can read.", "Some agents depend on the output of other agents and use it to do their own work.", "Each agent brings a different viewpoint or skill to the same problem.", "A final agent combines all the results into one clear and complete answer.", "Collaboration avoids conflicting answers, which can happen when agents work completely independently."]}],
  example:["A <b>₹60 lakh home loan</b> needs valuation, legal, income and credit checks.", "The Valuation agent finds the property is worth <b>₹80 lakh</b> and shares it.", "The Credit agent uses that value to calculate loan-to-value: <b>75%</b>.", "The Offer agent combines all results into <b>one clear offer</b>."],
  controls:[{id:'mode',type:'select',label:'Agents work',value:'collab',options:[['collab','Collaborating (shared state)'],['indep','Independently (no sharing)']]}],
  anim(p){
    const collab=p.mode==='collab';
    const nodes=[N('val','Valuation agent',140,70,'tool'),N('legal','Legal agent',140,190),N('income','Income agent',140,310),N('board','Shared state',420,190,'data'),N('credit','Credit agent',420,330,'llm'),N('offer','Offer agent',700,190,'llm')];
    const edges=[E('val','board'),E('legal','board'),E('income','board'),E('board','credit',{curve:34,label:'valuation'}),E('credit','board',{curve:34,label:'LTV'}),E('board','offer',{label:'all results'})];
    const f=flow({loan:6000000,notes:[]});
    const notes=[]; const n=x=>{notes.push(x);return {notes:notes.slice()};};
    f.s(['val','legal','income'],null,'Home loan ₹60L: 3 agents start in parallel');
    if(collab){
      f.s('board',['val>board','legal>board','income>board'],'Each writes to the <b>shared state</b>',Object.assign(n('valuation: ₹80L'),n('legal: title clear'),n('max EMI: ₹75,000')),{pk:'findings'})
       .s('credit','board>credit','Credit agent <b>reads the valuation</b> (₹80L) from another agent',null,{pk:'₹80L'})
       .s('board','credit>board','LTV = 60/80 = <b>75%</b> (limit 80%) ✓',n('LTV 75%'),{pk:'LTV 75%'})
       .s('offer','board>offer','Offer agent combines all → <b>one consistent offer</b>',{offer:'Approved ₹60L · 20 yrs · EMI ₹53,800'},{pk:'all'})
       .s('offer',null,'Customer gets a single clear answer ✓');
    } else {
      f.s(['val','legal','income'],null,'Agents answer separately — nobody shares',{answers:['valuation: ₹80L','legal: title clear','income: eligible']})
       .s('credit',null,'Credit agent <b>guesses</b> property value ₹55L → LTV 109% ✗',{answers:['valuation: ₹80L','legal: title clear','income: eligible','credit: reject (LTV 109%)']})
       .s('offer',null,'Conflicting answers (3 say yes, 1 says no) — customer confused ✗',{offer:'conflict'});
    }
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`import operator
from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START, END

class HomeLoanState(TypedDict, total=False):
    loan_amount: int
    salary: int
    property_value: int
    legal_ok: bool
    max_emi: int
    ltv: float
    notes: Annotated[list[str], operator.add]     # shared notebook
    offer: str

def valuation_agent(s): return {"property_value": 8_000_000, "notes": ["valuation ₹80L"]}
def legal_agent(s):     return {"legal_ok": True, "notes": ["title deed clear"]}
def income_agent(s):    return {"max_emi": s["salary"] // 2, "notes": ["max EMI = 50% salary"]}

def credit_agent(s):                               # uses the valuation agent's result
    ltv = s["loan_amount"] / s["property_value"]
    return {"ltv": ltv, "notes": [f"LTV {ltv:.0%} (limit 80%)"]}

def offer_agent(s):                                # combines everyone's work
    ok = s["ltv"] <= 0.8 and s["legal_ok"]
    return {"offer": f"Approved ₹{s['loan_amount']:,}, EMI up to ₹{s['max_emi']:,}"
                     if ok else "Reduce the loan amount"}

b = StateGraph(HomeLoanState)
for name, fn in [("valuation_agent", valuation_agent), ("legal_agent", legal_agent),
                 ("income_agent", income_agent), ("credit_agent", credit_agent),
                 ("offer_agent", offer_agent)]:
    b.add_node(name, fn)
for name in ["valuation_agent", "legal_agent", "income_agent"]:
    b.add_edge(START, name)                                    # parallel
b.add_edge("valuation_agent", "credit_agent")                  # depends on valuation
b.add_edge(["credit_agent", "legal_agent", "income_agent"], "offer_agent")
b.add_edge("offer_agent", END)

result = b.compile().invoke({"loan_amount": 6_000_000, "salary": 150_000})
print(result["notes"])
print(result["offer"])`,
  output:`['valuation ₹80L', 'title deed clear', 'max EMI = 50% salary', 'LTV 75% (limit 80%)']
Approved ₹6,000,000, EMI up to ₹75,000`,
  takeaway:'Collaborating agents share results and produce one consistent answer.'
});

T.push({
  title:'LangSmith & Observability',
  what:["<b>LangSmith</b> is a platform that records every run of your agents as a <b>trace</b>.", "A trace shows each node's input, output, time taken, tokens used and any error.", "<b>Dashboards</b> show trends such as error rate, speed and cost over many runs.", "<b>Evaluations</b> run your agent on a test dataset and score the results."],
  why:["Agents have many steps, so you need to see exactly where something went wrong.", "Shows how each decision was made, which matters for audits."],
  explain:"When an agent has many steps, it is hard to know what happened inside it. LangSmith records every run as a trace: which node ran, what went in and out, how long it took, how many tokens it used and whether it failed. Dashboards show these numbers across many runs, and evaluations test your agent on sample data so you can measure and improve its quality.",
  definition:[{"term": "LangSmith", "text": "LangSmith is a platform from the LangChain team for tracing, monitoring, debugging and evaluating LLM applications. It records every run of your agent so you can inspect it later."}, {"term": "Observability", "text": "Observability is the ability to see what is happening inside a system while it runs. For AI agents, it means knowing which step ran, what data it used, how long it took and where an error happened."}],
  traits:[{"group": null, "items": ["Tracing records every node and LLM call together with its input, output and execution time.", "Tracing is turned on simply by setting the environment variable LANGSMITH_TRACING to true.", "Monitoring dashboards show trends such as speed, error rate, token usage and cost over many runs.", "Debugging becomes easier because the trace shows exactly which step failed and why.", "Evaluation runs the agent on a labelled test dataset and scores how often its answers are correct."]}],
  example:["Ravi's run is traced: KYC <b>0.4 s</b>, credit <b>1.1 s</b>, risk <b>0.9 s</b>, letter <b>2.3 s</b>.", "In a failed run, the trace shows the <b>credit agent timed out</b> after 3 retries.", "The dashboard shows a <b>4% error rate</b> on the credit agent today.", "An evaluation on 50 labelled loans finds <b>1 wrong decision</b> to fix."],
  controls:[{id:'run',type:'select',label:'Inspect run',value:'error',options:[['ok','Successful run'],['error','Run with bureau timeout'],['eval','Evaluation (wrong decision)']]}],
  anim(p){
    const nodes=[N('kyc','kyc_agent',110,60),N('credit','credit_agent',110,150,'tool'),N('risk','risk_agent',110,240,'llm'),N('letter','letter_agent',110,330,'llm'),N('trace','LangSmith traces',430,190,'trace'),N('dash','Monitoring dashboard',720,90,'ui'),N('err','Error detection',720,290,'err')];
    const edges=[E('kyc','credit'),E('credit','risk'),E('risk','letter'),E('kyc','trace'),E('credit','trace'),E('risk','trace'),E('letter','trace'),E('trace','dash'),E('trace','err')];
    const f=flow({project:'loan-approval',spans:[]});
    const spans=[]; const sp=x=>{spans.push(x);return {spans:spans.slice()};};
    f.s('kyc',null,'LANGSMITH_TRACING=true → every node is recorded automatically')
     .s(['kyc','trace'],'kyc>trace','Span: kyc_agent · 0.4 s ✓',sp('kyc_agent 0.4 s ✓'),{pk:'span'});
    if(p.run==='error'){
      f.s(['credit','trace'],['kyc>credit','credit>trace'],'Span: credit_agent · <b>15.2 s ✗ TimeoutError</b> (3 retries)',sp('credit_agent 15.2 s ✗ TimeoutError'),{pk:'error span'})
       .s('err','trace>err','<b>Error detection</b>: run failed at <b>credit_agent</b>; input PAN, bureau URL, stack trace shown',{root_cause:'credit_agent → bureau timeout'},{pk:'alert'})
       .s('dash','trace>dash','Dashboard: error rate 4% today, p95 latency 15 s on credit_agent',{dashboard:{runs:250,error_rate:'4%',slowest:'credit_agent'}},{pk:'metrics'});
    } else {
      f.s(['credit','trace'],['kyc>credit','credit>trace'],'Span: credit_agent · 1.1 s ✓',sp('credit_agent 1.1 s ✓'),{pk:'span'})
       .s(['risk','trace'],['credit>risk','risk>trace'],'Span: risk_agent · 0.9 s · 820 tokens ✓',sp('risk_agent 0.9 s · 820 tok ✓'),{pk:'span'})
       .s(['letter','trace'],['risk>letter','letter>trace'],'Span: letter_agent · 2.3 s · 1,450 tokens ✓',sp('letter_agent 2.3 s · 1450 tok ✓'),{pk:'span'})
       .s('dash','trace>dash','Dashboard: total 4.7 s · 2,270 tokens · cost ₹0.40',{dashboard:{latency:'4.7 s',tokens:2270,cost:'₹0.40'}},{pk:'metrics'});
      if(p.run==='eval') f.s('err','trace>err','<b>Evaluation</b> on 50 labelled loans: 48/50 correct — case #17 approved but should be rejected',{evaluation:{accuracy:'96%',failed_case:'#17'}},{pk:'eval'});
    }
    return {nodes,edges,steps:f.steps};
  },
  code:String.raw`# pip install -U langsmith
import os
os.environ["LANGSMITH_TRACING"] = "true"            # turn tracing on
os.environ["LANGSMITH_API_KEY"] = "<your-api-key>"
os.environ["LANGSMITH_PROJECT"] = "loan-approval"

from langsmith import Client, traceable

@traceable(name="cibil_api")                        # trace your own functions too
def cibil_api(pan: str) -> int:
    return 780

# Every LangGraph node run is traced automatically
result = loan_graph.invoke({"customer": "Ravi", "pan": "ABCDE1234F", "amount": 500000})

# Evaluate decisions against a labelled dataset in LangSmith
def correct_decision(outputs: dict, reference_outputs: dict) -> bool:
    return outputs["decision"] == reference_outputs["decision"]

client = Client()
client.evaluate(
    lambda inputs: loan_graph.invoke(inputs),
    data="loan-decisions-v1",                       # dataset name in LangSmith
    evaluators=[correct_decision],
    experiment_prefix="risk-agent-v2",
)`,
  output:`LangSmith → Project "loan-approval"
  Run #a91f  4.7 s  2,270 tokens
   ├─ kyc_agent      0.4 s ✓
   ├─ credit_agent   1.1 s ✓   └─ cibil_api 0.9 s
   ├─ risk_agent     0.9 s ✓
   └─ letter_agent   2.3 s ✓
Experiment risk-agent-v2: correct_decision = 0.96`,
  takeaway:'LangSmith shows exactly which agent ran, how long it took and where it failed.'
});

/* ---------- 27: THE CAPSTONE — complete end-to-end flow ---------- */
T.push({
  title:'Smart Loan Approval System — Complete End-to-End Flow',
  capstone:true,
  what:["This page combines <b>every concept</b> into one complete workflow.", "Supervisor, memory, KYC subgraph, parallel async checks, retry and two-way agent messages.", "Conditional routing, human approval, a compliance improvement loop and a streamed letter.", "Checkpoints, an audit log and a LangSmith trace record everything."],
  why:["Shows how separate concepts fit together in a real system.", "A reference design you can explain in interviews and extend at work."],
  explain:"This final topic puts every earlier concept into one working system. A supervisor plans the work, memory is loaded, a subgraph and parallel agents run checks, failures are retried, and agents exchange messages. The graph then routes by condition, pauses for a human when needed, improves its output in a loop, streams the final answer and records everything in checkpoints and traces.",
  definition:[{"term": "Smart Loan Approval System", "text": "The Smart Loan Approval System is a complete multi-agent LangGraph application that processes a bank loan application from start to finish. It combines every concept from this course into one working workflow."}],
  traits:[{"group": null, "items": ["A supervisor plans the work and decides which agent should act next.", "The system is modular, with a reusable KYC subgraph and separate specialist agents.", "Credit, income and fraud checks run in parallel and failed calls are retried automatically.", "Conditional routing and human approval make sure every decision follows the bank's rules.", "Checkpoints, an audit log and LangSmith traces record every step for review and auditing."]}],
  example:["<b>Ravi</b> (₹5L, score 780) is approved automatically.", "<b>Meera</b> (₹15L) pauses for a loan officer — you click Approve or Reject.", "<b>Vikram</b>'s credit bureau fails twice, retries, then goes to review.", "<b>Karan</b> (score 610) is rejected with a clear letter."],
  controls:[{id:'who',type:'select',label:'Applicant',value:'meera',options:[['ravi','Ravi — ₹5L, score 780 (auto-approve)'],['meera','Meera — ₹15L, score 790 (officer approval)'],['vikram','Vikram — ₹5L, bureau down, score 720 (retry + review)'],['karan','Karan — ₹3L, score 610 (reject)']]}],
  choiceKeys:['decision'],
  vb:[1060,560],
  anim(p){
    const A={ravi:{nm:'Ravi',amt:500000,score:780,sal:85000,fails:0},meera:{nm:'Meera',amt:1500000,score:790,sal:160000,fails:0},vikram:{nm:'Vikram',amt:500000,score:720,sal:70000,fails:2},karan:{nm:'Karan',amt:300000,score:610,sal:30000,fails:0}}[p.who];
    const nodes=[N('customer','Customer app',85,280,'ui'),N('sup','Supervisor',265,280,'super'),N('mem','Memory (thread + store)',265,470,'data'),
      N('pan','PAN check',440,75,'tool'),N('aadhaar','Aadhaar check',620,75,'tool'),
      N('credit','Credit bureau',450,200,'tool'),N('income','Income agent',450,300),N('fraud','Fraud agent',450,400),
      N('risk','Risk agent',660,300,'llm'),N('officer','Loan officer',660,470,'human'),
      N('comp','Compliance agent',870,195,'agent'),N('letter','Letter writer',870,370,'llm'),N('trace','LangSmith trace',870,500,'trace'),
      END_(1000,280,'Customer')];
    const edges=[E('customer','sup'),E('sup','mem',{curve:18}),E('mem','sup',{curve:18}),E('sup','pan'),E('pan','aadhaar'),E('aadhaar','sup',{label:'kyc_status'}),
      E('sup','credit'),E('sup','income'),E('sup','fraud'),E('credit','risk'),E('income','risk',{curve:16}),E('risk','income',{curve:16}),E('fraud','risk'),
      E('risk','comp',{label:'approve'}),E('risk','officer',{label:'review'}),E('risk','letter',{label:'reject'}),E('officer','comp',{label:'approved'}),E('officer','letter',{label:'rejected'}),
      E('comp','letter',{curve:18,label:'write'}),E('letter','comp',{curve:18,label:'review'}),E('letter','end',{label:'stream'})];
    const groups=[{x:355,y:28,w:360,h:92,label:'KYC SUBGRAPH'},{x:355,y:160,w:190,h:290,label:'PARALLEL · ASYNC'}];
    const e=emi(A.amt,11.5,A.amt>1000000?60:36);
    const audit=[]; const log=x=>{audit.push(x);return {audit_log:audit.slice()};};
    const f=flow({customer:A.nm,amount:A.amt,kyc_status:'',credit_score:null,emi:e,emi_to_income:null,fraud_flag:null,risk:'',decision:'',letter:'',audit_log:[]});
    const amtS=inr(A.amt);
    f.s('customer',null,`<b>${A.nm}</b> applies for <b>${amtS}</b> in the bank app`,null,{cp:'CP1 · application'})
     .s('sup','customer>sup','<b>Supervisor</b> receives the application and plans: memory → KYC → checks → risk → decision',log('application received'),{pk:'application'})
     .s('mem','sup>mem','Load <b>memory</b>: thread LN-'+(5000+A.amt/100000)+' + long-term Store',null,{pk:'customer id'})
     .s('sup','mem>sup',A.nm==='Ravi'?'Store: existing customer since 2019, 1 loan repaid on time':'Store: new customer — no previous loans',log('memory loaded'),{pk:'profile'})
     .s('pan','sup>pan','<b>KYC subgraph</b> starts → PAN valid ✓',null,{pk:'PAN'})
     .s('aadhaar','pan>aadhaar','Aadhaar OTP verified ✓',null,{pk:'Aadhaar'})
     .s('sup','aadhaar>sup','Subgraph returns <b>kyc_status = verified</b>',Object.assign({kyc_status:'verified'},log('KYC verified')),{pk:'verified',cp:'CP2 · KYC done'})
     .s(['credit','income','fraud'],['sup>credit','sup>income','sup>fraud'],'Supervisor launches <b>3 parallel async checks</b>',null,{pk:'tasks'});
    if(A.fails){
      f.s(['credit','income','fraud'],null,'Credit bureau ✗ <b>TimeoutError</b> → RetryPolicy waits 1 s (income & fraud keep running)',log('bureau timeout #1'))
       .s(['credit','income','fraud'],null,'Retry 2 ✗ Timeout → waits 2 s',log('bureau timeout #2'))
       .s(['credit'],null,'Retry 3 ✓ score received',log('bureau ok on attempt 3'));
    }
    const foir=Math.round(e/A.sal*100);
    f.s(['credit','income','fraud'],null,`Results: CIBIL <b>${A.score}</b> · EMI ${inr(e)} = ${foir}% of salary · fraud clear`,Object.assign({credit_score:A.score,emi_to_income:foir+'%',fraud_flag:false},log('checks done (reducer appends)')))
     .s('risk',['credit>risk','income>risk','fraud>risk'],'<b>Fan-in</b>: Risk agent combines all three results',null,{pk:'results'})
     .s(['risk','income'],'risk>income','<b>Two-way</b>: Risk asks Income agent "any other EMIs?"',null,{pk:'question'})
     .s(['risk','income'],'income>risk','Income agent replies "none found"',null,{pk:'answer'});
    const risk=A.score>=750&&foir<=50?'low':A.score>=650?'medium':'high';
    const route=risk==='high'?'reject':(risk==='medium'||A.amt>1000000)?'review':'approve';
    f.s('risk',null,`Risk = <b>${risk}</b> → conditional route <b>${route}</b>`,Object.assign({risk},log('risk='+risk)),{cp:'CP3 · risk scored'});
    let decision=route==='approve'?'approved':route==='reject'?'rejected':'';
    if(route==='review'){
      const why=A.amt>1000000?'amount above ₹10L':'medium risk';
      f.s('officer','risk>officer',`<b>interrupt()</b> — ${why} → waiting for the loan officer`,{decision:'pending officer'},
        {pk:'approve?',choice:{key:'decision',prompt:`Loan officer: <b>approve ${amtS} for ${A.nm}?</b> (score ${A.score}, EMI ${inr(e)})`,options:[{label:'✓ Approve',value:'approve'},{label:'✕ Reject',value:'reject',cls:'danger'}]}});
      if(!p.decision) return {nodes,edges,groups,steps:f.steps};
      decision=p.decision==='approve'?'approved':'rejected';
      f.s('officer',null,`Officer → <b>Command(resume="${p.decision}")</b>; graph resumes`,Object.assign({decision},log('officer '+p.decision)));
    }
    if(decision==='approved'){
      f.s('comp',route==='review'?'officer>comp':'risk>comp','Compliance agent checks RBI rules before the letter',Object.assign({decision},log('compliance started')),{pk:'approved'})
       .s('letter','comp>letter','Letter writer drafts <b>approval letter v1</b>',{letter:'v1'},{pk:'write'})
       .s('comp','letter>comp','Compliance: Key Fact Statement missing → <b>revise</b> (iterative loop)',log('letter v1 rejected'),{pk:'v1'})
       .s('letter','comp>letter','Letter writer adds the KFS → <b>v2</b>',{letter:'v2 (with KFS)'},{pk:'revise'})
       .s('comp','letter>comp','Compliance approves ✓',log('letter v2 approved'),{pk:'v2',cp:'CP4 · letter approved'});
    } else {
      f.s('letter',route==='review'?'officer>letter':'risk>letter','Letter writer drafts a <b>rejection letter</b> with clear reasons',Object.assign({decision:'rejected',letter:'rejection'},log('rejection letter')),{pk:'rejected',cp:'CP4 · letter ready'});
    }
    const words=decision==='approved'?[`Dear ${A.nm},`,` your ${amtS} loan`,` is approved — EMI ${inr(e)}.`]:[`Dear ${A.nm},`,' we cannot approve',' your loan at this time.'];
    let acc='';
    words.forEach((w,i)=>{acc+=w; f.s(['letter','end'],'letter>end',`<b>Streaming</b> letter to the app: "${esc(w.trim())}"`,{screen:acc},{pk:'tokens'});});
    f.s('end',null,`<b>${A.nm}</b> receives the decision: <b>${decision.toUpperCase()}</b>`,log('decision delivered'),{cp:'CP5 · completed'})
     .s('trace',null,`<b>LangSmith trace</b>: ${audit.length+1} spans recorded${A.fails?', 2 retries on credit bureau':''} — full audit trail for the regulator`,{trace:{spans:audit.length+1,retries:A.fails,status:'success'}});
    return {nodes,edges,groups,steps:f.steps};
  },
  code:String.raw`import operator
from typing import Annotated, Literal, TypedDict
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, START, END
from langgraph.types import interrupt, Command, RetryPolicy
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.store.memory import InMemoryStore

llm = ChatOpenAI(model="gpt-4o-mini")

class LoanState(TypedDict, total=False):
    customer: str
    amount: int
    kyc_status: str
    credit_score: int
    income_ok: bool
    fraud_flag: bool
    risk: str
    decision: str
    letter: str
    audit_log: Annotated[list[str], operator.add]        # reducer: full audit trail

# ---- KYC subgraph ----
def pan_check(s):     return {"audit_log": ["PAN verified"]}
def aadhaar_check(s): return {"kyc_status": "verified", "audit_log": ["Aadhaar verified"]}
kyc = StateGraph(LoanState)
kyc.add_node("pan_check", pan_check)
kyc.add_node("aadhaar_check", aadhaar_check)
kyc.add_edge(START, "pan_check")
kyc.add_edge("pan_check", "aadhaar_check")
kyc.add_edge("aadhaar_check", END)

# ---- parallel checks ----
def credit_check(s): return {"credit_score": 790, "audit_log": ["CIBIL fetched"]}   # bureau call
def income_check(s): return {"income_ok": True, "audit_log": ["income verified"]}
def fraud_check(s):  return {"fraud_flag": False, "audit_log": ["fraud clear"]}

def risk_agent(s):
    if s["fraud_flag"] or s["credit_score"] < 650:
        return {"risk": "high", "decision": "rejected", "audit_log": ["risk high"]}
    risk = "low" if s["credit_score"] >= 750 else "medium"
    return {"risk": risk, "audit_log": [f"risk {risk}"]}

def route(s) -> Literal["compliance", "officer", "letter_writer"]:     # supervisor logic
    if s["risk"] == "high":
        return "letter_writer"
    if s["risk"] == "medium" or s["amount"] > 1_000_000:
        return "officer"
    return "compliance"

def officer(s) -> Command[Literal["compliance", "letter_writer"]]:    # human-in-the-loop
    answer = interrupt({"approve": s["customer"], "amount": s["amount"]})
    ok = answer == "approve"
    return Command(goto="compliance" if ok else "letter_writer",
                   update={"decision": "approved" if ok else "rejected"})

def compliance(s): return {"decision": "approved", "audit_log": ["RBI rules ok"]}

def letter_writer(s):
    text = llm.invoke(f"Write a {s['decision']} loan letter for {s['customer']}. "
                      "Include the Key Fact Statement.").content
    return {"letter": text, "audit_log": ["letter written"]}

def letter_ok(s) -> Literal["letter_writer", "__end__"]:                # iterative loop
    return END if "Key Fact Statement" in s["letter"] else "letter_writer"

b = StateGraph(LoanState)
b.add_node("kyc", kyc.compile())                                       # subgraph
b.add_node("credit_check", credit_check, retry_policy=RetryPolicy(max_attempts=3))
b.add_node("income_check", income_check)
b.add_node("fraud_check", fraud_check)
b.add_node("risk_agent", risk_agent)
b.add_node("officer", officer)
b.add_node("compliance", compliance)
b.add_node("letter_writer", letter_writer)
b.add_edge(START, "kyc")
for n in ["credit_check", "income_check", "fraud_check"]:
    b.add_edge("kyc", n)                                               # fan-out
b.add_edge(["credit_check", "income_check", "fraud_check"], "risk_agent")  # fan-in
b.add_conditional_edges("risk_agent", route)
b.add_edge("compliance", "letter_writer")
b.add_conditional_edges("letter_writer", letter_ok)
app = b.compile(checkpointer=InMemorySaver(), store=InMemoryStore())   # memory + time travel

config = {"configurable": {"thread_id": "LN-7002"}}
app.invoke({"customer": "Meera", "amount": 1500000}, config)          # pauses at officer
for chunk, meta in app.stream(Command(resume="approve"), config, stream_mode="messages"):
    print(chunk.content, end="")                                       # streamed letter
print(app.get_state(config).values["audit_log"])`,
  output:`Dear Meera, your ₹15,00,000 personal loan is approved ... Key Fact Statement ...
['PAN verified', 'Aadhaar verified', 'CIBIL fetched', 'income verified',
 'fraud clear', 'risk low', 'RBI rules ok', 'letter written']`,
  takeaway:'One graph combines supervisor routing, parallel agents, human approval, memory and tracing into a complete loan system.'
});

T.forEach((t,i)=>{ t.num=i+1; t.module=MODULES.findIndex(m=>m.topics.includes(i+1)); });
(window.TRACKS=window.TRACKS||{}).agentic={name:'Agentic AI',sub:'LangGraph · Smart Loan Approval',course:'LangGraph',modules:MODULES,topics:T,stepLabel:'Active agent',store:'loan_lg_visited'};
})();
