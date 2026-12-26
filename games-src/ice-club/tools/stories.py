import json,os
O='/home/claude/soccer-academy/news/content/hockey/'; os.makedirs(O,exist_ok=True)
def S(kind,slug,name,sub,facts,story,try_it,fun,quiz,src,pic):
    first=story[0]; d=first if len(first)<=158 else first[:150].rsplit(' ',1)[0].rstrip(',.')+'…'
    S.n+=1; json.dump(dict(kind=kind,slug=slug,name=name,sub=sub,facts=facts,story=story,try_it=try_it,fun_facts=fun,quiz=[dict(q=q,options=o,answer=a) for q,o,a in quiz],sources=[dict(name=x) for x in src],pic=pic,title=f'{name}: {sub}',description=d,order=S.n),open(O+slug+'.json','w'),ensure_ascii=False,indent=1)
S.n=0
S('current','marie-philip-poulin','Marie-Philip Poulin','Captain Clutch',{'Country':'Canada','Born':'March 28, 1991','From':'Beauceville, Quebec','Big days':'Olympic gold in 2010, 2014 and 2022'},[
 'When Marie-Philip was four, somebody put her into figure skates. She did not like it one bit. Her big brother had a stick and a puck, and that looked like much more fun. So at five she changed her skates and went after him and his friends.',
 'At eighteen she was the youngest player of Canada at the Olympic Games in Vancouver. In the final against the United States she scored twice. Canada won 2 to 0, and both goals were hers.',
 'Four years later, another final, another win, and the last goal was hers again. In 2022, the third time. When a match is very close and very important, she seems to become calm. That is why people call her Captain Clutch.',
 'In 2026 Canada lost the final by a single goal, and she had to be happy with silver. But no woman has ever scored more goals at the Olympic Games than the girl who did not like figure skating.'],
 'Next time a game is close, breathe in slowly and breathe out slowly before you go. Calm is something you can practise.',
 ['She has scored in four Olympic finals in a row. Nobody else has done that.','In 2020 there was even a doll that looked like her, in full hockey gear.','She shoots left.'],
 [('What did she try before hockey?',['Figure skating','Swimming','Chess'],0),('Who did she want to be like?',['Her teacher','Her brother','A film star'],1),('What do people call her?',['Captain Clutch','Queen Puck','Miss Vancouver'],0)],
 ['The Canadian Encyclopedia','Team Canada','CBC Sports','TSN'],dict(who='Maya',move='shot',place='arena'))
S('current','connor-mcdavid','Connor McDavid','Paint cans in the driveway',{'Country':'Canada','Born':'January 13, 1997','From':'Newmarket, Ontario','Plays':'Centre'},[
 'Connor was two and a half, and he had little plastic rollerblades on his feet. His father put him down in the basement, and off he went, round and round. Sometimes his stuffed animals had to come down too and watch the match.',
 'His grandmother stood in goal. She was very good at it, says his family.',
 'When he was about eight, the driveway became his school. He put paint cans in a long line and tied old sticks to them. Those were the enemies. He raced around them with the puck, looked at the clock, and started again. He wanted to beat only one person: himself, from yesterday.',
 'Years later he was the first player chosen by any team in the whole big league. Today people say that nobody skates faster with a puck. If you watch closely, you can still see the paint cans.'],
 'Put five cups in a line. Go around them with a ball and a stick, and count the seconds. Tomorrow, try to be one second quicker.',
 ['His parents said he was a year older than he was, so that he could start one year earlier.','He wears the number 97 because he was born in 1997.','He played on a team that his father coached.'],
 [('What stood in his driveway?',['Paint cans','Snowmen','Bicycles'],0),('Who did he try to beat?',['His dog','Himself','The mailman'],1),('Who stood in goal in the basement?',['His grandmother','A robot','Nobody'],0)],
 ['TSN','The Hockey News','Simon & Schuster: The McDavid Effect'],dict(who='Leo',move='cones',place='pond'))
S('current','sidney-crosby','Sidney Crosby','The most famous clothes dryer in the world',{'Country':'Canada','Born':'August 7, 1987','From':'Cole Harbour, Nova Scotia','Big day':'The golden goal, February 28, 2010'},[
 'In the basement of a house in Cole Harbour stood a hockey net. Behind the net stood the clothes dryer of the family. That was not a good place for a dryer.',
 'Sidney shot and shot. If the puck went into the net, fine. If it did not, there was a loud BANG, and the dryer had one more black mark. After some years it looked like a spotted cow.',
 'In 2010 the whole country watched him. Olympic final in Vancouver, Canada against the United States, two to two after sixty minutes. The next goal wins. Sidney called for the puck, got it, and shot at once. Goal! People danced in the streets from one ocean to the other.',
 'And the dryer? It stands in a sports museum in Nova Scotia now. It is proof that he did not always hit the net.'],
 'Hang up an old towel and shoot soft balls at it twenty times. Count the hits, and do not worry about the misses. Just move the dryer first.',
 ['His number is 87, because he was born on 8/7/87.','His father was a goalie.','He could skate when he was three.'],
 [('What stood behind the net?',['A clothes dryer','A piano','A fish tank'],0),('When did he score the golden goal?',['1987','2010','2022'],1),('Where is the dryer today?',['In a museum','On the Moon','In a lake'],0)],
 ['The Canadian Encyclopedia','NHL.com','Olympics.com'],dict(who='Sam',move='celly',place='arena'))
S('current','sarah-nurse','Sarah Nurse','Eighteen points in seven games',{'Country':'Canada','Born':'January 4, 1995','From':'Hamilton, Ontario','Big day':'Olympic gold and a record, 2022'},[
 'In Sarah’s family everybody seems to be good at something with a ball or a puck. One cousin plays hockey, one cousin plays basketball, an uncle played football, and her two little brothers skate as well. Family dinners must be loud.',
 'When she was seven, she watched the women of Canada win Olympic gold on television. From that day she knew what she wanted.',
 'At her first Olympic Games, in 2018, she scored one goal, and Canada came second. It hurt. She went home and worked for four years. In 2022 she came back and collected eighteen points in seven games. No woman had ever had so many at one Olympic Games. She also scored the first goal of the final, and this time it was gold.',
 'She was the first Black woman to win Olympic gold in hockey. Now she helps girls who have never been to a rink to see a match and to try it.'],
 'Think of something that went wrong for you last time. Practise it for five minutes today. Only that.',
 ['Thirteen of her eighteen points were passes to somebody who scored.','She was the first woman on the cover of a famous hockey video game.','The old record belonged to Hayley Wickenheiser. You can read about her here too.'],
 [('How many points did she get in 2022?',['Three','Eighteen','One hundred'],1),('What were most of these points?',['Passes for a goal','Fights','Penalties'],0),('Who else plays sport in her family?',['Nobody','Only her cat','Cousins, brothers and an uncle'],2)],
 ['NHL.com','CBC Sports','IIHF','City of Hamilton'],dict(who='Aisha',move='pass',place='night'))
S('current','connor-hellebuyck','Connor Hellebuyck','The little brother goes in goal',{'Country':'United States','Born':'May 19, 1993','From':'Commerce, Michigan','Plays':'Goalie','Big day':'Olympic gold, February 22, 2026'},[
 'Connor has a brother who is fourteen months older. The brother wanted to shoot. Somebody had to stand in the net. You can guess who that was.',
 'They were on rollerblades in the basement, and the balls came and came. Connor found out something funny. He liked it.',
 'The best teams did not ask for him. He played for his normal school, with his classmates. Later he played in a small league in Texas, far away from home. He just kept stopping pucks, one after the other, until people had to look.',
 'In February 2026 he stood in the net in the Olympic final against Canada. Forty-two shots flew at him. He stopped forty-one, one of them with his stick behind his back! The United States won 2 to 1 in overtime. For Canada it was a sad day. But everybody agreed: what a goalie.'],
 'Let somebody roll twenty soft balls at you. Stop them with your hands, your feet, your knees. How many did you get?',
 ['He was voted the best goalie of the league three times.','His mother is an artist and has written books for children.','It was the first Olympic gold for the men of the United States since 1980.'],
 [('Why did he become a goalie?',['His brother wanted to shoot','He had a new mask','He was cold'],0),('How many of 42 shots did he stop in the final?',['Ten','Forty-one','None'],1),('Where did he play when he was a teenager?',['For his school','On the Moon','Nowhere'],0)],
 ['NFHS','NBC Olympics','USA Hockey','International Business Times'],dict(who='Jay',move='save',place='arena'))
S('legend','wayne-gretzky','Wayne Gretzky','One goal, then 378',{'Country':'Canada','Born':'January 26, 1961','From':'Brantford, Ontario','Number':'99'},[
 'Every winter Walter Gretzky stood in his garden at night with a hose and made ice. He did it for his children, and also because it was cold to stand at the river all day. The other kids of the street came too.',
 'Wayne started to play in a team when he was six. The others were ten. Do you know how many goals he scored in the whole season? One.',
 'The next year it was 27. Then 104. Then 196. And when he was ten, he scored 378 goals in one season. That was not magic. It was the garden, every day, until somebody called him in for dinner.',
 'He was never the biggest or the strongest. He looked, he thought, and he passed. In the big league he scored 92 goals in one season, and nobody has done it since. When he stopped, the league decided that nobody will ever wear his number 99 again.'],
 'Write down one thing you can do only once today. Practise, and write the number down again next week. Remember: Wayne began with one.',
 ['He took 99 because of his hero Gordie Howe, who wore number 9.','His family’s rink in the garden had a nickname: the Wally Coliseum.','By the age of 13 he had scored more than a thousand goals.'],
 [('How many goals did he score in his first season?',['One','Fifty','378'],0),('Who made the ice in the garden?',['The mayor','His father','A machine'],1),('Why may nobody wear 99 any more?',['It is too heavy','To honour him','It got lost'],1)],
 ['NHL.com','The Canadian Encyclopedia'],dict(who='Leo',move='pond',place='pond'))
S('legend','hayley-wickenheiser','Hayley Wickenheiser','The girl who changed in the storage room',{'Country':'Canada','Born':'August 12, 1978','From':'Shaunavon, Saskatchewan','Medals':'Four Olympic golds and one silver'},[
 'Shaunavon is a small farming town. At night it is very dark and very quiet there, and you could hear one sound: water. Hayley’s father was in the garden with a hose, making a rink for his daughter.',
 'There were no girls’ teams near her, so she played with the boys. Not everybody liked that. Hayley cut her hair short, came early, changed her clothes in some spare room and ran quickly through the hall, so that nobody would look at her.',
 'On the ice she did not hide. At fifteen she played for Canada. In the end she had four Olympic gold medals and one silver, and more goals for her country than any woman before her.',
 'And then she did something else she had dreamed of as a little girl, after a friend had been hurt and doctors had helped him. She went to university and became a doctor too.'],
 'Is there somebody in your team who comes early and sits alone? Sit down next to them today.',
 ['She also played softball at the Olympic Games.','Her father was a sports teacher.','She has worked for the Toronto Maple Leafs, to help young players grow.'],
 [('Who built her rink?',['Her father','The boys','A farmer’s cow'],0),('Why did she come early?',['To sleep','So nobody would look at her','For breakfast'],1),('What did she become after hockey?',['A pilot','A doctor','A baker'],1)],
 ['NHL.com','CBC Sports','The Canadian Encyclopedia','Reader’s Digest Canada'],dict(who='Zoe',move='skate',place='pond'))
S('legend','bobby-orr','Bobby Orr','The day he could fly',{'Country':'Canada','Born':'March 20, 1948','From':'Parry Sound, Ontario','Played':'Defence','Big day':'May 10, 1970'},[
 'In Parry Sound the bay freezes in winter, and then you have the biggest rink in the world. Bobby was four when he skated out there. When you play with many children on a huge piece of ice, you learn one thing: if you lose the puck, you may have to run very, very far. So he learned to keep it.',
 'When he was twelve, some men from Boston came to watch two other boys. They went home and talked only about Bobby.',
 'In those days defenders stayed at the back. Bobby did not. He took the puck behind his own net and skated all the way to the other one, and then he was back again before anyone noticed. Twice he had more points than every attacker in the league.',
 'In 1970 Boston had not won the cup for 29 years. Forty seconds into overtime a pass came, he shot, and somebody’s stick lifted him off his feet. The puck was in. Bobby flew through the air with both arms up, like a superhero, and a man took a picture. You can see it in Boston today, made of metal.'],
 'Play keep-away for three minutes in a small space. Do not give the ball away. That is how Bobby learned it.',
 ['He was named best defender of the league eight times in a row.','On his statue in Boston are the names of all his friends from that team. He wanted it so.','His father built a small rink at home as well.'],
 [('Where did he skate when he was four?',['On a frozen bay','In a shop','On a roof'],0),('What did defenders do before him?',['They sang','They stayed at the back','They wore hats'],1),('What did he do after the goal in 1970?',['He flew through the air','He went home','He fell asleep'],0)],
 ['NHL.com','ESPN','The Canadian Encyclopedia','History.com'],dict(who='Kai',move='celly',place='city'))
S('legend','willie-oree','Willie O’Ree','The secret of number 22',{'Country':'Canada','Born':'October 15, 1935','From':'Fredericton, New Brunswick','Big day':'January 18, 1958'},[
 'Willie had a secret, and he told almost nobody. When he was a young player, a puck had hit his face. After that he could see nearly nothing with his right eye. The doctors said: you will never play hockey again.',
 'Willie thought about it. He still had one good eye, two fast legs, and a big dream. So he went back on the ice and turned his head a little more than the others.',
 'On January 18, 1958, he played for Boston in Montreal. He was the first Black player in the history of the big league. Boston won 3 to 0. Some people in other rinks shouted ugly things at him. He answered with his skating. He said that he let such words go in one ear and out of the other.',
 'On New Year’s Day 1961 he scored his first goal in that league. He played hockey until he was over forty. After that he travelled from town to town and helped thousands of children to skate, whatever they looked like and wherever they came from.'],
 'Cover one eye with your hand and catch a soft ball five times. Now think about how Willie played a whole match like that.',
 ['His number 22 hangs under the roof in Boston, and nobody else may wear it there.','He played for more than twenty years with one good eye.','It took sixteen years until a second Black player came into the league.'],
 [('What was his secret?',['He could see with only one eye','He could not swim','He had two hats'],0),('What did he do when people shouted at him?',['He shouted back','He skated on','He went home'],1),('What did he do after his career?',['He helped children to play','He became a king','He sold ice cream'],0)],
 ['The Canadian Encyclopedia','NHL.com','Smithsonian Magazine'],dict(who='Jay',move='skate',place='town'))
S('legend','jacques-plante','Jacques Plante','No mask, no goalie',{'Country':'Canada','Played':'Goalie for Montreal','Big day':'November 1, 1959'},[
 'Imagine a goalie with no mask. Nothing at all in front of his face, and hard pucks flying around. For many years that was normal. Whoever asked for a mask was called a coward.',
 'Jacques Plante thought that was silly. He had a mask made for himself and wore it in training. His coach did not like it. In a match, the coach said, you take that thing off.',
 'On November 1, 1959, in New York, a shot hit Jacques in the face. He had to be sewn up. Teams had no second goalie with them in those days. Everybody waited. Jacques said: I go back only with my mask. The coach had no choice.',
 'The crowd stared. A man with a white face stood in the net! Montreal won 3 to 1, and then they won and won. After a while nobody laughed any more. Today every goalie in the world, big or small, wears a mask.'],
 'Check your own gear today: helmet, cage, neck guard, mouthguard. Does everything fit? Good. Say thank you to Jacques.',
 ['Another goalie, Clint Benedict, had tried a leather mask in 1930, but only for a short time.','Montreal did not lose for eighteen matches in that time.','Later goalies began to paint their masks. Some have dragons, some have bears.'],
 [('What did goalies wear on their face before 1959?',['Mostly nothing','Sunglasses','A scarf'],0),('Why did the coach have to say yes?',['There was no other goalie','He lost a bet','It was his birthday'],0),('What happened after the first game with the mask?',['Montreal kept winning','The mask broke','He gave up'],0)],
 ['NHL.com','CBC','The Canadian Encyclopedia'],dict(who='Sam',move='mask',place='city'))
S('history','the-first-indoor-game','The First Game Under a Roof','March 3, 1875',{'When':'March 3, 1875','Where':'Victoria Skating Rink, Montreal','Players':'Nine on each side'},[
 'People had played with sticks on frozen ponds for a long time. There were not many rules, and if it snowed, the game was over.',
 'A young engineer in Montreal, James Creighton, had an idea. Why not play inside? There was a beautiful hall with ice where ladies and gentlemen went skating to music. He put a small notice into the newspaper: a game of hockey will be played this evening.',
 'There was one problem. A ball jumps, and the hall was full of windows and people. So they used something flat that stays on the ice: a round piece of wood. Today we call it a puck.',
 'Nine against nine they played, and about forty people came to watch. Some skaters were angry, because they wanted their ice back, and there was a bit of trouble at the end. But the next day it was in the newspaper. Hockey as we know it had begun.'],
 'Slide a coin over a smooth table, and then roll a marble. Which one stays where you want it? Now you know why hockey has a puck.',
 ['The ice in that hall was about as big as the ice in the big league today.','The first pucks were made of wood. Now they are rubber.','Many of the players were students.'],
 [('Why did they not use a ball?',['It jumps too much','It was too expensive','Nobody had one'],0),('How many players had each team?',['Three','Nine','Twenty'],1),('Who were angry?',['The skaters who wanted the ice','The horses','The bakers'],0)],
 ['McGill University','History.com','Parks Canada','NHL.com'],dict(who='Noah',move='faceoff',place='town'))
S('history','the-stanley-cup','The Cup That Gets Lost','A trophy with adventures',{'Since':'1893','Named after':'Lord Stanley','Weighs':'About 16 kilograms'},[
 'Lord Stanley came to Canada from England, and he saw something he had never seen before: hockey. He and his family loved it at once. So he bought a silver bowl and said: this is for the best team. It cost less than fifty dollars.',
 'Every winning team may take the cup home. That was not always a good idea. In 1905 some players of Ottawa kicked it like a football, and it landed in a canal. Luckily the canal was frozen. The next morning they came back and found it there.',
 'In 1924 the players of Montreal had a flat tire on the way to their party. They got out, put the cup on the side of the road, changed the tire and drove off. Something is missing, thought one of them. It was still sitting in the snow, all alone, when they came back.',
 'Another time the mother of a photographer planted flowers in it. The cup has grown a lot since then, because all the names of the winners are written on it. And today somebody with white gloves travels with it, everywhere.'],
 'Make your own cup from a bowl and some foil. Write on it who won the family game tonight, and leave room for many names.',
 ['One player, Henri Richard, has his name on it eleven times as a player.','Some names are spelled wrong. Once it says “Ilanders” instead of “Islanders”.','When there is no more room, an old ring is taken off and kept in a museum.'],
 [('What did the first cup look like?',['A small silver bowl','A shoe','A sword'],0),('Where did the Montreal players forget it?',['In a hotel','At the side of the road','On a train'],1),('What did somebody once plant in it?',['Flowers','Carrots','A tree'],0)],
 ['NHL.com','The Canadian Encyclopedia','Popular Science','Mental Floss'],dict(who='Tia',move='group',place='arena'))
S('history','the-longest-game','The Longest Game','Nine periods, one goal',{'When':'March 24 and 25, 1936','Where':'The Forum, Montreal','Score':'Detroit 1, Montreal Maroons 0'},[
 'It was half past eight in the evening when Detroit and the Montreal Maroons began. After three periods it was still nil to nil. So they had to play on, until somebody scored.',
 'Fourth period: nothing. Fifth: nothing. The ice was full of holes, and the players could hardly lift their legs. Nobody in the hall had ever seen a match like this. Sixth, seventh, eighth period. It was after midnight.',
 'The goalie of Detroit, Normie Smith, stopped about ninety shots that night. Then, in the ninth period, his coach sent out the youngest one of all. His name was Modere, but everybody called him Mud. He was 21, he had come to the team only two weeks before, and he still had some strength left.',
 'Mud got the puck, and Mud shot. It was in! The clock said 2:25 in the morning. They had played almost three whole matches in one night. It is still the longest game in the history of the league.'],
 'When you are tired today, do one more minute of something you like. Only one. Mud needed just one more shot.',
 ['The game lasted 176 minutes and 30 seconds of real playing time.','Two days later the same teams played again.','Normie Smith lost more than five kilograms that night from sweating.'],
 [('What was the score?',['1 to 0','8 to 7','0 to 0'],0),('When did it end?',['At noon','At 2:25 in the morning','Before dinner'],1),('Who scored?',['The youngest player','The goalie','A fan'],0)],
 ['NHL.com','ESPN','Library and Archives Canada'],dict(who='Max',move='duel',place='night'))
S('history','the-ice-machine','The Machine That Makes New Ice','Frank Zamboni and his funny car',{'When':'1949','Where':'Paramount, California','Before':'More than one hour of work','After':'About ten minutes'},[
 'You would think that the ice machine was invented where it is cold. No! It comes from sunny California, where people grow oranges.',
 'Frank Zamboni and his family sold big blocks of ice there. Then people bought refrigerators, and nobody needed the blocks any more. What do you do with a lot of cold? They built a skating rink.',
 'But skates scratch the ice. So a few times a day everyone had to get off. Three or four men scraped the ice, washed it, wiped it and put new water on it. It took more than an hour. Frank watched, and he thought: there must be a better way.',
 'He built, and it did not work. He built again. After many years, in 1949, he had a strange car made from old parts. It scraped, washed and put down new water, all at once, in about ten minutes. Children all over the world love to watch it. Maybe you do too.'],
 'Think of a job at home that takes too long. Draw a machine that could do it. Frank also began with an idea and old parts.',
 ['The first machine still exists.','A famous figure skater saw it and wanted one at once. So Frank had to build a second one.','Some of these machines are made in Brantford, Ontario, the home town of Wayne Gretzky.'],
 [('Where was the machine invented?',['In California','At the North Pole','In Montreal'],0),('What did his family sell before?',['Blocks of ice','Shoes','Oranges'],0),('Did it work the first time?',['Yes','No, he needed many years','Nobody knows'],1)],
 ['Smithsonian Magazine','NPR','The Canadian Encyclopedia'],dict(who='Mei',move='ice',place='town'))
S('history','the-black-hockey-league','The League from the Churches','Nova Scotia, 1895',{'When':'Founded in 1895','Where':'Halifax and Dartmouth, Nova Scotia','Players':'More than 400'},[
 'More than a hundred years ago, Black players in Canada were not welcome in many hockey teams. That was wrong and unfair. In Halifax and Dartmouth some church leaders said: then we make our own league.',
 'Their teams had wonderful names: the Eurekas, the Jubilees, the Sea-Sides. In winter, when church was over, people walked to the rink to watch. Black and white families stood next to each other, because the hockey was so quick and so exciting.',
 'And these players had new ideas. In those days a goalie had to stand up. One of theirs, Henry Franklyn, went down on the ice to stop the puck, just as goalies do today. Historians think that a very hard shot, the slap shot, was seen there early too. The newspapers called it a baseball shot.',
 'For a long time hardly anybody knew this story. Two brothers looked through old newspapers and wrote a book about it. In 2020 there was a stamp for the league, and now it is officially a part of the history of Canada.'],
 'Ask the oldest person you know about a game they played as a child. Write it down. That is how stories are saved.',
 ['The league began 22 years before the big league of today.','There were as many as twelve teams.','Wooden pucks were used at first.'],
 [('Who started the league?',['Church leaders','A king','A shoe factory'],0),('What was new about their goalies?',['They went down on the ice','They sang','They used two sticks'],0),('How was the story found again?',['In old newspapers','In a bottle','In a dream'],0)],
 ['Parks Canada','The Canadian Encyclopedia','NHL.com','BlackPast'],dict(who='Jay',move='butterfly',place='pond'))
print(S.n)
