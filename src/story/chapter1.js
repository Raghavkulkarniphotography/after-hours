// Chapter data. Add chapters by creating chapter2.js in this format and registering it in store.js.
// fx keys: ceo_s1 (CEO/existing secretary), ceo_s2 (CEO/new secretary), s1_s2. Stats: trust attraction chemistry respect jealousy emotional
export default { title: 'The Interview', start: 'a1', nodes: {
a1:{speaker:'narrator',text:'Monday, 9:00. The top floor is quiet. Your assistant of three years knocks and steps in.',cam:'wide',next:'a2'},
a2:{speaker:'s1',expr:'serious',cam:'s1',text:'Your nine o’clock is here. Her résumé is strong, but I want you to judge her yourself. Shall I bring her in?',next:'a3'},
a3:{speaker:'s2',expr:'smile',cam:'group',text:'Good morning. Thank you for seeing me. I’ve followed this company for years.',choices:[
 {text:'Welcome. Tell me why you want this job.',fx:{ceo_s2:{respect:1}},next:'b1'},
 {text:'You’re early. I like that. Sit down.',fx:{ceo_s2:{chemistry:1},ceo_s1:{jealousy:1}},next:'b1'},
 {text:'Let’s skip the pleasantries. Convince me.',fx:{ceo_s2:{respect:1,trust:-1}},set:{blunt:true},next:'b1'}]},
b1:{speaker:'s2',expr:'smile',cam:'s2',text:'I want to run something that matters. Being the person who makes a great team work better is a career I’m proud of.',choices:[
 {text:'What would you do if you disagreed with me?',fx:{ceo_s2:{respect:2}},set:{askedDisagree:true},next:'b2'},
 {text:'Where do you see yourself in five years?',fx:{ceo_s2:{trust:1}},next:'b2'},
 {text:'Tell me something about you that isn’t on the résumé.',fx:{ceo_s2:{chemistry:2,emotional:1}},set:{askedPersonal:true},next:'b2'}]},
b2:{speaker:'s1',expr:'serious',cam:'s1',text:'May I ask one? Our clients call at midnight and the inbox never empties. How do you handle pressure?',next:'b3'},
b3:{speaker:'s2',expr:'surprised',cam:'s2',text:'Honestly, I make a list and start with the hardest thing. And I tell people when I’m overloaded instead of letting things slip.',choices:[
 {text:'That honesty is what we need. (Glance at your assistant)',fx:{ceo_s2:{trust:2},s1_s2:{respect:1}},next:'c1'},
 {text:'We never slip here. Keep that in mind.',fx:{ceo_s2:{respect:-1},ceo_s1:{respect:1}},next:'c1'}]},
c1:{speaker:'narrator',cam:'ceo',text:'The candidate leaves. Your assistant waits for your verdict, arms folded.',next:'c2'},
c2:{speaker:'s1',expr:'serious',cam:'s1',text:'Be straight with me. Is this about the work, or about something else?',choices:[
 {text:'The work. She’s qualified and you’ll train her.',fx:{ceo_s1:{trust:2,respect:1}},next:'d1'},
 {text:'Both of us have to trust her. I’ll rely on your judgement.',fx:{ceo_s1:{trust:2},s1_s2:{respect:1}},set:{consultedS1:true},next:'d1'},
 {text:'I’m the CEO. I’ll decide.',fx:{ceo_s1:{trust:-2,respect:-1}},next:'d1'}]},
d1:{speaker:'narrator',cam:'ceo',text:'Decision time.',choices:[
 {text:'Hire her.',set:{hired:true},fx:{ceo_s2:{trust:1},ceo_s1:{jealousy:1}},next:'e1'},
 {text:'Decline politely, with feedback.',set:{hired:false},fx:{ceo_s2:{respect:1}},next:'e2'}]},
e1:{speaker:'s2',expr:'smile',cam:'s2',text:'Thank you. I won’t let you down. I start tomorrow?',next:'end'},
e2:{speaker:'s2',expr:'serious',cam:'s2',text:'I appreciate the honesty. I’ll take the feedback with me.',next:'end'}
}};
