const subjects=['Math','Reading','Writing','Science','Society','Life Skills','Arts','PE'];
const groups=[
'M01:Number Recognition:8,M02:Counting I:10,M03:Counting II:10:M02,M04:Counting III:15:M03,M05:Comparing Numbers:6:M01,M06:Shapes I:8,M07:Patterns I:6,M08:Addition I:15:M02,M09:Subtraction I:15:M08,M10:Measurement I:8::e',
'R01:Alphabet:20,R02:Letter Sounds:20,R03:Phonics I:25:R02,R04:Simple Words:20:R03,R05:Story Comprehension:12,R06:Independent Reading:25:R04:e',
'W01:Pencil Control:8,W02:Handwriting I:20,W03:Writing Words:15:W02,W04:Creative Writing:20:W03:e',
'S01:Living Things:8,S02:Plants & Animals:10,S03:Weather & Seasons:8,S04:Five Senses:6,S05:Dinosaurs:10::e,S06:Space Exploration:15::e',
'C01:My Community:8,C02:Rules & Cooperation:6,C03:World Cultures:12::e',
'P01:Personal Care:8,P02:Understanding Emotions:10,P03:Communication:10,P04:Personal Safety:6,P05:Gardening:12::e,P06:Cooking Basics:12::e,L01:Korean I:20::e,L02:Spanish I:20::e,T01:Computer Basics:12::e',
'A01:Drawing I:8,A02:Rhythm & Music:8,A03:Watercolor I:12::e,A04:Piano I:20::e,A05:Sculpture I:15::e',
'E01:Balance & Coordination:10,E02:Cooperative Games:10,E03:Gymnastics I:15::e'];
const second=[
'Place Value I:15,Addition II:20:M08,Subtraction II:20:M09,Counting to 120:8:M04,Measurement II:12,Telling Time I:10,Money I:10,Geometry II:10:M06,Multiplication Introduction:15:M11:e,Fractions Introduction:12::e',
'Phonics II:20:R03,Reading Fluency I:20:R04,Reading Comprehension I:20:R05,Vocabulary I:15,Independent Reading II:20:R06:e,Poetry I:10::e',
'Handwriting II:12:W02,Sentence Writing:20:W03,Spelling I:15,Grammar I:12,Story Writing I:20:W04:e,Journal Writing:10::e',
'Animal Habitats:12,Plant Life Cycles:12,Light and Sound:12,Materials and Matter:12,Astronomy I:15::e,Human Anatomy I:15::e,Experiments I:15::e',
'Maps and Directions:10,Community and Citizenship:10,Past and Present:10,World Geography I:15::e,World Cultures II:15:C03:e',
'Emotional Regulation:10,Responsibility:10,Problem Solving I:10,Cooking II:15:P06:e,Gardening II:15:P05:e,Korean II:20:L01:e,Spanish II:20:L02:e,Computer Skills II:15:T01:e',
'Drawing II:10:A01,Music II:10:A02,Watercolor II:15:A03:e,Piano II:20:A04:e,Sculpture II:15:A05:e,Dance I:15::e,Acting I:15::e',
'Physical Coordination II:10,Team Sports I:10,Gymnastics II:15:E03:e,Athletics I:15::e'];
const third=['Place Value II:15,Addition III:20,Subtraction III:20,Multiplication I:20,Fractions I:15,Time II:10,Money II:10,Geometry III:15','Reading Fluency II:20,Reading Comprehension II:25,Vocabulary II:15,Chapter Books:20','Paragraph Writing:20,Spelling II:20,Grammar II:15,Creative Stories:20','Ecosystems:15,Earth Science:15,Forces and Motion:15,Scientific Observation:15','Local History:15,Geography II:15,Civic Responsibility:15','Independent Routines:10,Conflict Resolution:15,Digital Literacy:15','Drawing III:15,Music III:15,Watercolor III:15::e','Fitness I:15,Team Sports II:15'];
const courses=groups.flatMap((g,sub)=>g.split(',').map(t=>{let [id,name,h,pre,e]=t.split(':');return{id,name,hours:+h,pre,req:e!=='e',sub,year:1}}));
[second,third].forEach((g,k)=>g.forEach((line,sub)=>line.split(',').forEach((t,j)=>{let [name,h,pre,e]=t.split(':');courses.push({id:k===0&&sub===0&&j===1?'M11':'Y'+(k+2)+'MRWSC PAE'.replace(' ','')[sub]+String(j+1).padStart(2,'0'),name,hours:+h,pre,req:e!=='e',sub,year:k+2})})));