import json,os
O='/home/claude/soccer-academy/news/content/baseball/'
def S(kind,slug,name,sub,facts,story,try_it,fun,quiz,src,pic):
    first=story[0]; d=first if len(first)<=158 else first[:150].rsplit(' ',1)[0].rstrip(',.')+'…'
    S.n+=1; json.dump(dict(kind=kind,slug=slug,name=name,sub=sub,facts=facts,story=story,try_it=try_it,fun_facts=fun,quiz=[dict(q=q,options=o,answer=a) for q,o,a in quiz],sources=[dict(name=x) for x in src],pic=pic,title=f'{name}: {sub}',description=d,order=S.n),open(O+slug+'.json','w'),ensure_ascii=False,indent=1)
S.n=0
S('current','shohei-ohtani','Shohei Ohtani','He pitches, he hits, and he picks up luck',{'Country':'Japan','Born':'July 5, 1994','Plays':'Pitcher and hitter','Team':'Los Angeles Dodgers'},[
 'Most players choose. You are a pitcher, or you are a hitter. A boy from a quiet part of Japan wanted to be both. His father coached him, and people told him later that nobody could do two jobs at once.',
 'When he was sixteen, Shohei drew a big square and split it into 81 small boxes. In the middle he wrote his dream. In the boxes around it he wrote what he had to do for it. Some boxes were about throwing. But one box said: pick up trash.',
 'Why trash? He believes that somebody has dropped a little luck, and that you can pick it up. If you watch him closely, you can still see him bend down and put a bit of paper in his pocket.',
 'He became the first player with 50 home runs and 50 stolen bases in one season. In 2026 he hit 30 home runs and hardly let anyone score when he pitched. Then his knee and his arm hurt, and he had to stop pitching in July. Even the best have to rest, heal and begin again.'],
 'Draw nine boxes. Write your dream in the middle and eight small things around it. One of them has to be something kind.',
 ['His mother was a strong badminton player.','He was also a very good swimmer at school.','His childhood team is called the Mizusawa Pirates.'],
 [('What is special about Shohei?',['He pitches and he hits','He only runs','He plays without a cap'],0),('What did he write in one of his boxes?',['Buy a car','Pick up trash','Sleep all day'],1),('Why did he stop pitching in July 2026?',['He was bored','It was raining','His body needed to heal'],2)],
 ['MLB.com','Nippon.com','NPR'],dict(who='Kai',move='pitch',place='stadium'))
S('current','pete-crow-armstrong','Pete Crow-Armstrong','The boy whose catcher was his mom',{'Country':'United States','Born':'March 25, 2002','Plays':'Centre field','Team':'Chicago Cubs'},[
 'Pete’s mother is an actress. Long before he was born she played the mom in a film about a boy and a baseball team. Then she got a boy of her own, and he wanted to throw, every day, in the backyard. Somebody had to catch. So she put on the glove.',
 'She caught him for years. When he was eleven, one of his fast balls hit her on the leg. That was the day she said: now you need somebody else.',
 'Pete grew up near Los Angeles, but he cheered for the Chicago Cubs, like his dad. And one day he really played for them, in the middle of the outfield, where you have to run the furthest and never be afraid of the wall.',
 'In 2026 he hit 45 home runs and stole 41 bases. Only six players had ever reached forty of both before him. Every single voter chose him as the most valuable player of the National League.'],
 'Ask someone in your family to throw or catch with you for ten minutes. Then swap jobs.',
 ['People call him PCA, after his three names.','He won the prize for the best outfield glove too.','Stealing a base is allowed. It means running while the pitcher throws.'],
 [('Who caught his balls when he was little?',['A robot','His mother','A famous pitcher'],1),('Which team did he cheer for as a boy?',['The Chicago Cubs','The Toronto Blue Jays','The New York Yankees'],0),('What does “40 and 40” mean?',['Forty hot dogs','Forty years old','Forty home runs and forty stolen bases'],2)],
 ['MLB.com','Wikipedia','Fangirl Sports Network'],dict(who='Noah',move='fly',place='park'))
S('current','vladimir-guerrero-jr','Vladimir Guerrero Jr.','Born in Montreal, loved in Toronto',{'Country':'Born in Canada, plays for the Dominican Republic','Born':'March 16, 1999','Plays':'First base','Team':'Toronto Blue Jays'},[
 'When Vladdy was very small, his father played baseball in Montreal. There is a famous photo of the two of them: a tall man in a Montreal shirt, and beside him a tiny boy in the same shirt, lifting his cap to the crowd.',
 'He grew up in the Dominican Republic, where baseball is played on every street. At sixteen he signed with Toronto. Everyone knew his name already, and that is not always easy. People ask: are you as good as your dad?',
 'He answered with his bat. In 2021 he hit 48 home runs. No one in the big leagues hit more that year. In the autumn of 2025 he hit and hit, was chosen as the best player of the series, and took the Blue Jays to the World Series for the first time since 1993.',
 '“I was born here,” he said that night. He has promised to stay in Toronto for many years.'],
 'Think of something a parent or grandparent is good at. Let them show you, then do it your own way.',
 ['Fans call him Vladdy.','He wears number 27, like his father.','He and his father both once hit more than 40 home runs in a season.'],
 [('Where was he born?',['Montreal','Miami','Tokyo'],0),('What did his father do?',['He was a pilot','He was a baker','He played baseball'],2),('Which team does he play for?',['The Cubs','The Blue Jays','The Brewers'],1)],
 ['MLB.com','Wikipedia'],dict(who='Sam',move='homer',place='stadium'))
S('current','josh-naylor','Josh Naylor','Slow feet, a quick mind',{'Country':'Canada','Born':'June 22, 1997, in Mississauga','Plays':'First base','Team':'Seattle Mariners'},[
 'Three brothers from Mississauga, Ontario, made a game out of everything. They played catch on the sidewalk. They asked their dad to take them to the batting cage, even on Christmas Day.',
 'All three were picked by big league clubs in the first round. Josh is the oldest. For a while he and his brother Bo played for the same team, and their parents heard the two names one after the other over the loudspeaker.',
 'Josh is strong, but he is not fast. In a race most players would beat him. So how did he steal 30 bases in 2025, and get caught only twice? He watched. He studied every pitcher, how he lifts his foot, how he looks over his shoulder. Then he went at just the right moment.',
 'In 2026 he was the captain of Team Canada. Being quick is a gift. Being ready is something you can learn.'],
 'Watch a friend for one minute before you play tag. What do they do just before they run? Now use it.',
 ['His brothers are called Bo and Myles.','His cousin plays in the big leagues too.','A stolen base starts with a good look, not with a fast foot.'],
 [('Where is Josh from?',['Mississauga','Vancouver','Halifax'],0),('How did he steal so many bases?',['He was the fastest runner','He watched the pitchers closely','He wore special shoes'],1),('Who else in his family plays?',['Nobody','Only his uncle','His two brothers'],2)],
 ['MLB.com','Wikipedia'],dict(who='Max',move='slide',place='school'))
S('current','william-contreras','William Contreras','The little brother behind the mask',{'Country':'Venezuela','Born':'December 24, 1997','Plays':'Catcher','Team':'Milwaukee Brewers'},[
 'In the harbour town of Puerto Cabello three brothers had no real baseball. So they made one, from old paper and tape. A stick was the bat. William was the smallest.',
 'His brother Willson became a catcher in the big leagues. For years people said about William: that is Willson’s little brother. He became a catcher too. In 2022 both of them started in the All-Star Game, on the same team.',
 'A catcher sits behind the plate and sees the whole field. He shows the pitcher what to throw. He gets dirty, he gets bruises, and he hardly ever gets the applause.',
 'In October 2026 he got it. He hit very well in the World Series, threw out four runners who tried to steal, and Milwaukee won its first title ever. The best player of the final was the one behind the mask.'],
 'Roll some old paper into a ball and put tape around it. Now you have a ball that is safe to hit in the yard.',
 ['He was born on Christmas Eve.','As a boy he played second base and shortstop.','A catcher wears a mask, a chest protector and shin guards.'],
 [('What was their first ball made of?',['Glass','Paper and tape','Wood'],1),('What does a catcher do?',['Sits behind the plate and helps the pitcher','Sells tickets','Stands far in the outfield'],0),('What did his team win in 2026?',['A cooking show','A swimming race','The World Series'],2)],
 ['MLB.com','World Baseball News','Fox Sports'],dict(who='Leo',move='catcher',place='night'))
S('current','kelsie-whitmore','Kelsie Whitmore','The first name on the list',{'Country':'United States','Born':'July 5, 1998','Plays':'Pitcher and outfielder','Team':'San Francisco Firebells'},[
 'Kelsie loved baseball, not softball. As a girl she played Little League with the boys. As she got older there were fewer and fewer girls on the field, until she was often the only one. She stayed.',
 'In 2022 she joined a men’s team in New York, the Staten Island FerryHawks. She became the first woman ever to start a game in that league, and three days later the first to pitch in it. The bases were full when she came in. She got the out.',
 'Then something new began. In 2026 women had their own professional baseball league again, after a very long time. Four teams. And when they chose players, the first name that was called was hers.',
 'She pitched, she played in the outfield, she hit three home runs in one evening, which nobody in the league had done before. Her team finished first in the season. Los Angeles won the final. And in the stands there were girls with gloves on their hands.'],
 'Are you the only one who likes something? Do it anyway, and invite one friend to try it with you.',
 ['She was the captain of her team.','She won a gold medal with Team USA in Toronto in 2015.','She can bat from the left and from the right side.'],
 [('What was special about her in 2022?',['She started a game in a men’s league','She invented the bat','She flew to the moon'],0),('When did the new women’s league play its first season?',['1910','1999','2026'],2),('What did she do when she was the only girl?',['She stopped','She stayed','She changed to chess'],1)],
 ['MLB.com','Just Women’s Sports','Wikipedia'],dict(who='Tia',move='pitch',place='sunset'))
S('legend','jackie-robinson','Jackie Robinson','The bravest season',{'Country':'United States','Born':'January 31, 1919','Played':'Brooklyn Dodgers, and Montreal before that','Number':'42'},[
 'Once there was a rule nobody had written down: Black players were not allowed in the big leagues. It was not fair, and everybody knew it.',
 'In 1946 Jackie Robinson came to play in Montreal first. The people there clapped for him, talked to him, and helped his wife Rachel at home. He was the best hitter of the whole league. When Montreal won the final, the fans carried him around the field on their shoulders.',
 'On April 15, 1947 he walked onto the grass in Brooklyn, and the unfair rule was broken. Some people shouted terrible things at him. He had promised not to shout back. He answered with his legs and his bat. He stole bases, even home plate, and at the end he was the best newcomer of the year.',
 'After him the door stayed open. Today no team gives out number 42 any more. Only on one day, April 15, every player wears it.'],
 'Is someone in your group always left out? Today, ask that person first.',
 ['In Montreal he wore number 9.','He was also great at running, football and basketball.','He and Rachel never forgot how kind Montreal was to them.'],
 [('Which Canadian city did he play in?',['Calgary','Montreal','Ottawa'],1),('What did he do when people shouted?',['He answered with good play','He went home','He threw the ball at them'],0),('What happens on April 15?',['Nobody plays','Everyone gets a cake','Every player wears number 42'],2)],
 ['MLB.com','The Canadian Encyclopedia','CBC'],dict(who='Jay',move='run',place='school'))
S('legend','roberto-clemente','Roberto Clemente','The arm and the heart',{'Country':'Puerto Rico','Born':'August 18, 1934','Played':'Pittsburgh Pirates','Prizes':'12 Gold Gloves, 3,000 hits'},[
 'Roberto was the youngest of a big family in Puerto Rico. He carried a rubber ball everywhere and squeezed it, all day long, to make his hand strong. When there was no ball, he hit cans with a stick.',
 'He became one of the best right fielders who ever lived. A runner would think: that ball is far away, I can make it. Then came the throw, straight as a string, and the runner was out.',
 'He was proud of where he came from, and he spoke up when players from Latin America were treated badly. The last hit he made in the 1972 season was number 3,000. Exactly 3,000.',
 'That winter an earthquake hit Nicaragua. Roberto collected food and medicine and wanted to bring it there himself. His plane never arrived. People remember him for his throws, but even more for that flight. Every year a player who helps others gets the Roberto Clemente Award.'],
 'Find one thing at home that somebody else needs more than you do. Ask your family how to give it.',
 ['He played a season in Montreal before Pittsburgh.','He was good at throwing the javelin.','He was the first player from Latin America in the Hall of Fame.'],
 [('How did he make his hand strong?',['With a rubber ball','With a hammer','With a piano'],0),('How many hits did he make?',['30','300','3,000'],2),('Who gets the award with his name?',['The tallest player','A player who helps others','The loudest fan'],1)],
 ['National Baseball Hall of Fame','SABR','Wikipedia'],dict(who='Kai',move='throw',place='sunset'))
S('legend','fergie-jenkins','Fergie Jenkins','The pitcher from Chatham, Ontario',{'Country':'Canada','Born':'December 13, 1942','Played':'Mostly for the Chicago Cubs and Texas Rangers','Wins':'284'},[
 'Fergie was tall, very tall, and what he wanted most was to play hockey. His father had been a ballplayer in a famous Black team from Chatham, the All-Stars. When Fergie came home from hockey with stitches in his head, his mother had an idea: how about baseball?',
 'He practised throwing at small things, again and again, until the ball went exactly where he looked. That was his secret. Others threw harder. Hardly anyone threw so exactly.',
 'Six years in a row he won 20 games or more for the Cubs. In 1971 he got the prize for the best pitcher of the National League. No Canadian had ever won it before.',
 'He finished with 284 wins and more than three thousand strikeouts. In 1991 he became the first Canadian in the Hall of Fame. His father was sitting in the crowd.'],
 'Stand five steps from a box. How many of ten soft throws go in? Count again tomorrow.',
 ['He also played basketball at school.','He often pitched the whole game without a break.','There is a statue of him.'],
 [('What did he want to play first?',['Tennis','Hockey','Golf'],1),('What was his secret?',['He threw very exactly','He threw with both hands','He wore two gloves'],0),('What was he first at in 1991?',['The first astronaut','The first mayor','The first Canadian in the Hall of Fame'],2)],
 ['The Canadian Encyclopedia','National Baseball Hall of Fame','MLB.com'],dict(who='Jay',move='windup',place='stadium'))
S('legend','larry-walker','Larry Walker','The goalie who became a slugger',{'Country':'Canada','Born':'December 1, 1966, in Maple Ridge','Played':'Montreal, Colorado and St. Louis','Prize':'Most valuable player 1997'},[
 'Larry was a goalie. He stood in the net for thirteen years and dreamed of the National Hockey League. One of his teammates, Cam Neely, really made it there. Larry did not. At seventeen he was told: sorry, not you.',
 'His high school in Maple Ridge had no baseball team at all. He had only played it in the summer, for fun. But a scout from Montreal saw him swing and thought: this boy can learn the rest.',
 'And he had a lot to learn. He was far behind boys who had played all year since they were small. He asked, he tried, he laughed about his mistakes, and he got better every month.',
 'In 1997 he was the most valuable player of the National League, the first Canadian ever. He had to wait until his very last chance for the Hall of Fame. In 2020 the call came. He had not become a goalie. He had become Larry Walker.'],
 'Try a sport you have never played for a whole week. Being a beginner is allowed.',
 ['He won seven Gold Gloves.','He batted left and threw right.','He and Fergie Jenkins are both from Canada and both in the Hall of Fame.'],
 [('What was he first?',['A hockey goalie','A cook','A swimmer'],0),('What was missing at his school?',['Windows','A teacher','A baseball team'],2),('What did he win in 1997?',['A car race','The prize for the most valuable player','A singing contest'],1)],
 ['The Canadian Encyclopedia','National Baseball Hall of Fame','CBC'],dict(who='Max',move='homer',place='sunset'))
S('legend','toni-stone','Toni Stone','The girl who would not go home',{'Country':'United States','Born':'July 17, 1921','Played':'Second base','Team':'Indianapolis Clowns, 1953'},[
 'In St. Paul there was a girl who only wanted one thing: to play ball. People told her that girls do not do that. She went back to the field every day. The children called her Tomboy, and she did not mind.',
 'When she was grown up there was still no place for her. The big leagues did not take women. So she played with men’s teams that travelled by bus from town to town.',
 'In 1953 the Indianapolis Clowns needed somebody at second base. The last one had been very good. His name was Hank Aaron. They gave the job to Toni. She was the first woman to play as a regular in a men’s big league, the Negro American League.',
 'Not everyone was kind to her. But one spring day, she told people later, she faced Satchel Paige, the most famous pitcher of them all, and got a hit. It was, she said, the happiest moment of her life.'],
 'Write down one thing people say is “not for you”. Under it, write what you will do about it.',
 ['Her real name was Marcenia.','Two more women played in the league after her.','A field in St. Paul carries her name.'],
 [('Which position did she play?',['Pitcher','Second base','Umpire'],1),('Who had played there before her?',['Hank Aaron','Babe Ruth','Her brother'],0),('What was her happiest moment?',['A new bus','A long sleep','A hit against Satchel Paige'],2)],
 ['MLB.com','Minnesota Historical Society','SABR'],dict(who='Aisha',move='ground',place='school'))
S('legend','bonnie-baker','Mary “Bonnie” Baker','The catcher from Regina',{'Country':'Canada','From':'Regina, Saskatchewan','Played':'Catcher for the South Bend Blue Sox','Stolen bases':'506'},[
 'In the George family in Regina everybody played ball: nine children, and nearly all of them could catch. Mary was one of them.',
 'In 1943 there was a war, and many ballplayers were soldiers. So a chewing gum maker from Chicago started a league for women. They came from all over, 68 of them from Canada. Mary worked in a store. She put her glove in a suitcase and went.',
 'The players had to wear skirts, even when they slid into a base. It scraped their legs. They slid anyway. Mary, whom everyone called Bonnie, was one of the best catchers, and she loved to run. In one season she stole 94 bases.',
 'In 1950 she even became the manager of a team. When her playing days were over, she talked about sport on the radio. Many years later a film was made about the league.'],
 'Put your glove by the door tonight. Bonnie always knew where hers was.',
 ['Her sister played in the league too.','The Canadian players are all in the Canadian Baseball Hall of Fame.','A catcher has to stand up and sit down more than a hundred times in a game.'],
 [('Where was she from?',['Regina','Paris','Boston'],0),('Why did a women’s league start in 1943?',['It was too hot','Many men were away in the war','There were no more bats'],1),('What did the players have to wear?',['Ski boots','Raincoats','Skirts'],2)],
 ['The Canadian Encyclopedia','Canada’s Sports Hall of Fame','SABR'],dict(who='Mei',move='catcher',place='park'))
S('history','the-game-in-beachville','The game in Beachville','An old letter from Ontario',{'Where':'Beachville, Ontario','When':'June 4, 1838','Ball':'Twisted yarn covered with calfskin'},[
 'On a holiday in June 1838 two teams met in a field near a small village in Ontario. They had a club cut from cedar wood, and a ball made of yarn with calfskin around it. There were five bases, not four.',
 'A seven-year-old boy was watching. His name was Adam Ford. He looked at everything very carefully.',
 'Nearly fifty years later, when he was a doctor, he wrote a letter to a sports newspaper. He remembered where the bases were, how the ball was made, and even the names of the players. Later a professor checked the names. The people had really lived there.',
 'Was it already baseball? People still argue about that. In 1846 there was a game in New Jersey with rules more like today’s. But the story from Beachville is one of the oldest we have, and we only have it because a child paid attention.'],
 'Tonight, write down one game you played today: who, where, and what the ball was made of. Somebody may read it in fifty years.',
 ['In that game you could be hit by the ball to be out.','Beachville is a little east of London, Ontario.','The two teams are in the Canadian Baseball Hall of Fame.'],
 [('Who remembered the game?',['A boy named Adam Ford','The king','A newspaper robot'],0),('What was the ball made of?',['Plastic','Yarn and calfskin','Stone'],1),('How many bases were there?',['Two','Ten','Five'],2)],
 ['The Canadian Encyclopedia','SABR','Canada’s History'],dict(who='Noah',move='trio',place='sunset'))
S('history','the-first-gloves','The first gloves','Why a player was ashamed of his hands',{'When':'Around 1875','Before':'Everybody caught with bare hands','Today':'A big leather pocket'},[
 'Imagine catching a hard ball with your bare hands, all afternoon. That is how it was in the beginning. Players had crooked fingers and were proud of them.',
 'Around 1875 a first baseman named Charlie Waitt had had enough. He put on a leather glove. It was not white or brown. It was the colour of skin, because he hoped nobody would notice.',
 'They noticed. They laughed. But his hands hurt a lot less than theirs. A famous pitcher, Albert Spalding, saw it and thought about it for a while. Then he wore a glove too, a black one, for everyone to see. Later his company sold gloves.',
 'Bit by bit the glove grew. It got padding, and strings between the fingers, and a deep pocket. Today nobody laughs. The clever thing was not to be tough. The clever thing was to protect your hands.'],
 'Put a ball in your glove, close it and tie a belt around it for the night. That makes a pocket.',
 ['At first players wore small gloves on both hands.','Catchers got their masks at about the same time.','A glove is worn on the hand you do not throw with.'],
 [('Why was the first glove the colour of skin?',['It was cheaper','He hoped nobody would see it','It was a rule'],1),('What did the others do first?',['They laughed','They clapped','They went home'],0),('On which hand do you wear a glove?',['Always the right','On both','The one you do not throw with'],2)],
 ['National Baseball Hall of Fame','SABR'],dict(who='Leo',move='ground',place='sunset'))
S('history','joe-carter-1993','The home run that ended it all','Toronto, October 23, 1993',{'Where':'Toronto','Score':'8 to 6','Teams':'Blue Jays and Philadelphia'},[
 'It was the last inning. Toronto was losing by one. If Philadelphia held on, there would be one more game, and anything could happen. Two Blue Jays were waiting on the bases. Joe Carter came to bat.',
 'The pitcher threw as hard as he could. Strikes and balls, back and forth. Then came a low ball on the inside. Joe swung, and for a moment nobody was sure. It flew low and fast to the left. Then it was over the fence.',
 'Three runs. The World Series was finished. Joe jumped around the bases like a child, up and down, up and down. The man on the radio told him to touch them all, because he would never hit a bigger home run in his life.',
 'Toronto had won in 1992, and now again. Only once before in history had a World Series ended with a home run. Ask a grown-up who was in Canada that night. They probably still know where they were sitting.'],
 'Ask someone older: where were you when the Blue Jays won in 1993? Listen to the whole story.',
 ['The radio voice was Tom Cheek.','The stadium was called SkyDome then.','A runner has to touch every base, even after a home run.'],
 [('What did Joe Carter do?',['He caught a fly ball','He hit a home run and the series was over','He slept'],1),('How many titles did Toronto win in a row?',['Two','Seven','None'],0),('What must you do after a home run?',['Sit down','Swap shirts','Touch all the bases'],2)],
 ['MLB.com','National Baseball Hall of Fame','Wikipedia'],dict(who='Jay',move='cheer',place='stadium'))
S('history','venezuela-2026','A whole country gets a holiday','The World Baseball Classic 2026',{'When':'March 17, 2026','Where':'Miami','Final':'Venezuela 3, United States 2'},[
 'Every few years the best players go home, in a way. They take off the shirts of their clubs and put on the shirts of their countries. That is the World Baseball Classic.',
 'In 2026 Venezuela reached the final for the first time. On the other side stood the United States, a team full of stars. Venezuela led by two. Then, late in the game, Bryce Harper hit a home run and it was level.',
 'Many teams would have dropped their heads. Venezuela went back to bat. In the last inning Eugenio Suárez hit a long double, a teammate raced home, and it was 3 to 2. Their pitcher finished the job.',
 'No team from South America had ever won before. The best player of the tournament was Maikel García. And at home, in Venezuela, the whole country got a holiday.'],
 'When something goes wrong today, say: we still have one more turn. Then take it.',
 ['Japan had won three times before.','The Americans made only three hits in the final.','García did not make a hit in the final, but his fly ball brought in the first run.'],
 [('Who won the final?',['Venezuela','Iceland','Canada'],0),('What happened late in the game?',['The lights went out','It started to snow','The other team made it level'],2),('What did they get at home?',['More homework','A holiday','A new bat for everyone'],1)],
 ['MLB.com','Olympics.com','World Baseball Softball Confederation'],dict(who='Aisha',move='cheer3',place='night'))
S('history','the-long-wait','The long wait of Milwaukee','A first title after more than fifty years',{'Team':'Milwaukee Brewers','Began':'1969','First title':'October 28, 2026'},[
 'Some teams win all the time. The Milwaukee Brewers were not one of them. They began in 1969 in Seattle, under another name, and after a single year they moved to Milwaukee.',
 'Then they waited. Children became parents. Parents became grandparents. Once, in 1982, they were very close, and they lost the last game.',
 'In October 2026 they were in the World Series again, against Tampa Bay. They won three games in a row. Then they lost one that went on for twelve innings. On October 28 they won the fifth, 4 to 1. After more than fifty years they were champions for the first time.',
 'If your team lost today, think of the people of Milwaukee. They kept coming back, with the same caps and the same songs. That is a kind of winning too.'],
 'Choose something that is hard for you and mark every day you try it. Not every day you win. Every day you try.',
 ['The first year they were called the Seattle Pilots.','A normal game has nine innings.','The mascots race in sausage costumes in their stadium.'],
 [('When did they win their first title?',['1969','1982','2026'],2),('Where did the team begin?',['Seattle','Rome','Toronto'],0),('How many innings does a normal game have?',['Three','Nine','Twenty'],1)],
 ['Fox Sports','MLB.com','Wikipedia'],dict(who='Zoe',move='trophy',place='stadium'))
print(S.n)
