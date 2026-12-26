import json,os
O='/home/claude/soccer-academy/news/content/flag-football/'; os.makedirs(O,exist_ok=True)
def S(kind,slug,name,sub,facts,story,try_it,fun,quiz,src,pic):
    first=story[0]; d=first if len(first)<=158 else first[:150].rsplit(' ',1)[0].rstrip(',.')+'…'
    S.n+=1; json.dump(dict(kind=kind,slug=slug,name=name,sub=sub,facts=facts,story=story,try_it=try_it,fun_facts=fun,quiz=[dict(q=q,options=o,answer=a) for q,o,a in quiz],sources=[dict(name=x) for x in src],pic=pic,title=f'{name}: {sub}',description=d,order=S.n),open(O+slug+'.json','w'),ensure_ascii=False,indent=1)
S.n=0
S('current','sara-parker','Sara Parker','From the school team to the top of the world',{'Country':'Canada','From':'Greenfield Park, Quebec','Plays':'Quarterback','Big day':'World champion, August 2026'},[
 'Sara was thirteen when she picked up a football for the first time. She was not dreaming of medals. Her school had a flag team, her friends were going, and she wanted to go with them.',
 'Thirteen years later she stood on a field in Düsseldorf, Germany, with a maple leaf on her shirt. It was the final of the world championship. Canada against the United States, who had won the title three times in a row.',
 'It was 14 to 14 at half-time. Sara threw, Canada scored, and then it was 27 to 20. With three seconds left the Americans were only a few yards away. One last try. The defenders of Canada held on, and it was over. World champions!',
 'Sara was chosen as the best player of the whole tournament. And because of that week, Canada will play at the Olympic Games in Los Angeles in 2028, the first time flag football is part of them.'],
 'Ask a friend to try a new sport with you, just for one day. You both start from zero, and that is the fun of it.',
 ['She also played for Concordia University in Montreal.','In 2025 Canada won bronze at the World Games in China.','Flag football is very popular in Quebec.'],
 [('Why did Sara start with flag football?',['She wanted to go with her friends','She lost a bet','Her teacher made her'],0),('Who did Canada beat in the final?',['Japan','The United States','Italy'],1),('Where will flag football be in 2028?',['On the Moon','At the Olympic Games','Nowhere'],1)],
 ['The Canadian Press','The World Games','Concordia Stingers'],dict(who='Maya',move='pass',place='stadium'))
S('current','diana-flores','Diana Flores','Eight years old, on a dusty field',{'Country':'Mexico','Born':'September 28, 1997','Plays':'Quarterback and captain','Big day':'World Games gold, 2022'},[
 'In Mexico City a father showed his daughter the game he loved. Diana was eight. There was no team for girls of her age, so she played with girls who were sixteen and seventeen, twice as old and much taller.',
 'The club had a beautiful field with real grass and lights. But that one was for the men. The girls had to play next door, on a field of dust. Diana played there anyway, and she learned to be quick, because she was the smallest.',
 'People told her she was too small and too short. At sixteen she was called to the national team. In 2022, at the World Games, she was the quarterback when Mexico won gold against the United States, 39 to 6.',
 'Today many girls in Mexico play flag football, and Diana will be with her team at the Olympic Games in 2028. She says that when she steps on a field, she is still that girl of eight.'],
 'Play one game today with somebody older than you. Do not try to be stronger. Try to be quicker.',
 ['Millions of people saw her run away from famous players in a film during the Super Bowl in 2023.','She has written a book that explains flag football.','Her father played football at school too.'],
 [('How old was Diana when she began?',['Eight','Eighteen','Two'],0),('What was the field of the girls made of?',['Ice','Dust','Sand from the beach'],1),('What helped her against bigger players?',['Shouting','New shoes','Being quick'],2)],
 ['Sports Illustrated','NBC News','Reuters'],dict(who='Aisha',move='run',place='sunset'))
S('current','housh-doucette','Darrell “Housh” Doucette','He knows where everybody is',{'Country':'United States','Born':'June 29, 1989, in New Orleans','Plays':'Quarterback','Big days':'World champion again in 2026'},[
 'Darrell’s first love was not football. It was bowling. His mom, his dad, his uncles and his cousins all bowled, and he grew up between the rolling balls and the falling pins. At school he won a state championship in it.',
 'But from second grade on he also played flag football. When he was a teenager, a terrible storm called Hurricane Katrina hit New Orleans, and his family had to leave the city. As soon as he finished school, he went back home, and he started to play flag again with friends at university.',
 'He is not tall, and he was never a star of the big leagues. He became the best at something else: seeing. He looks at the field and knows who will be free in two seconds.',
 'In March 2026 his team played against famous professionals, with flags instead of tackles. His team won every game. In August he and the United States became world champions again.'],
 'Look at the room for five seconds. Close your eyes. Where is everything? That is how a quarterback trains his eyes.',
 ['He has bowled a perfect game: twelve strikes in a row.','His nickname is Housh.','He studied how people think. That is called psychology.'],
 [('What was his first love?',['Bowling','Chess','Skiing'],0),('Why did his family leave the city?',['For a holiday','Because of a big storm','To find a lion'],1),('What is he very good at?',['Being tall','Singing','Seeing who will be free'],2)],
 ['USA Football','NBC Sports','Team USA'],dict(who='Jay',move='pass',place='stadium'))
S('current','vanita-krouch','Vanita Krouch','The PE teacher with world titles',{'Country':'United States','Born':'1980','Plays':'Quarterback','Job':'PE teacher in Texas'},[
 'Vanita’s parents came from Cambodia. They had to run away from a terrible war, and they started again with almost nothing in Texas. Sport cost money, and there was none left for that.',
 'In third grade her PE teacher, Toni Neibes, noticed how much the girl loved to run. She signed Vanita up for soccer, paid for it, and helped her to get there. Vanita still calls her a second mom.',
 'She grew up, played basketball at university, and only then tried flag football. She turned out to be wonderful at it. She became quarterback of the United States and won the world championship more than once.',
 'And her job? She is a PE teacher at an elementary school. On Monday morning there is a world champion in the school gym, with a whistle and a bag full of balls.'],
 'Think of a grown-up who helped you to do something you love. Tell them thank you today.',
 ['She was already over forty when she won gold in 2024.','She wears number 4.','People call her the Tom Brady of flag football.'],
 [('Who helped Vanita when she was little?',['Her PE teacher','A robot','The mayor'],0),('Which sport did she play at university?',['Basketball','Ice hockey','Golf'],0),('What is her job?',['Pilot','PE teacher','Baker'],1)],
 ['USA Football','NBC Sports','Alabama News Center'],dict(who='Mei',move='hold',place='school'))
S('current','chase-and-sydney-brown','Chase and Sydney Brown','Twins from London, Ontario',{'Country':'Canada','Born':'March 21, 2000','Play':'Running back and safety','Teams in 2026':'Cincinnati Bengals and Atlanta Falcons'},[
 'Two boys, one face. Chase and Sydney are identical twins from London, Ontario. When they were small, money was short, and the family moved a lot. Their mom became very ill, and a kind helper called Nancy looked after the boys. But the two always had each other, and they had football.',
 'They played for the London Junior Mustangs. Back then it was the other way round: Sydney ran with the ball, and Chase tried to stop him.',
 'They left home together to play at a school in Florida, and later they were on the same university team. In 2023 both were picked for the big league, the NFL, but by two different clubs.',
 'In October 2024 they stood on the same field in different shirts. It was the first time in their lives that they were not on the same team. Their mom sat in the stands and did not know where to look. They call each other almost every evening.'],
 'Do something as a pair today: carry something heavy, cook, or build a tower. Who is good at what?',
 ['Chase is a running back: he carries the ball.','Sydney is a safety: he is the last man of the defence.','Their mother got well again.'],
 [('What are Chase and Sydney?',['Cousins','Twins','Neighbours'],1),('Where are they from?',['London in Ontario','London in England','Paris'],0),('What was new in October 2024?',['They played against each other','They stopped playing','They changed names'],0)],
 ['Cincinnati Bengals','CTV News','TSN'],dict(who='Kai',move='duel',place='park'))
S('current','jordan-mailata','Jordan Mailata','“Where do these pads go?”',{'Country':'Australia','Born':'March 31, 1997','Plays':'Tackle: he protects the quarterback','Team':'Philadelphia Eagles'},[
 'Jordan grew up in Sydney, Australia, and played rugby with his brothers. He was huge and quick, but nobody could find the right place for him. So somebody asked: have you ever thought of American football?',
 'He had seen the Super Bowl on television, once a year. That was all he knew. When he got his first playbook he thought it was a manual for a spaceship. In his first training he held up the pads and asked: where do these go?',
 'In 2018 the Philadelphia Eagles picked him, although he had never played a single game. For two years he did not play in a match. He learned. How to stand. How to move his feet. Again, and again, and again.',
 'Then he became one of the best in the world at his job, and in February 2025 he won the Super Bowl. His job is to protect a friend, so the friend can throw. Hardly anybody claps for that. His team does.'],
 'Start something you know nothing about. Ask the very first question out loud. It is not silly.',
 ['He sings so well that he was on a television show, hidden in a costume.','He is more than two metres tall.','His family comes from Samoa.'],
 [('Which sport did Jordan play first?',['Rugby','Tennis','Swimming'],0),('What did he think his playbook was?',['A cookbook','A manual for a spaceship','A map'],1),('What is his job in the team?',['He sells tickets','He protects the quarterback','He kicks'],1)],
 ['CNN','The Guardian','The Ringer'],dict(who='Max',move='coach',place='park'))
S('current','josh-allen','Josh Allen','One thousand emails',{'Country':'United States','Born':'May 21, 1996','Plays':'Quarterback','Team':'Buffalo Bills'},[
 'Firebaugh is a very small town in California, better known for its melons than for its athletes. Josh grew up on a farm there. He worked in the fields, he helped in the restaurant of his mother, and in between he threw a football.',
 'When he finished school, he waited for a letter from a university team. None came. Not one. So he played for a small college, and when the season was over he sat down and wrote to the coaches himself.',
 'He sent about one thousand emails. Hello, my name is Josh, please look at my film. Hardly anyone answered. In the end one university, Wyoming, wanted him. One was enough.',
 'Years later he was chosen as the most valuable player of the whole league. In 2025 the football field of his old school got a new name: Josh Allen Field.'],
 'Is there something you want to ask, but you are shy? Write it down in two sentences, and send it or say it.',
 ['As a boy he played many sports, and he tells children to do the same.','His family has lived in Firebaugh for generations.','The Buffalo Bills play only about two hours from Toronto.'],
 [('Where did Josh grow up?',['On a farm','On a ship','In a castle'],0),('How many emails did he send?',['About ten','About one thousand','None'],1),('How many universities did he need in the end?',['One','Fifty','All of them'],0)],
 ['Sports Illustrated','ESPN','Yahoo Sports'],dict(who='Leo',move='pass',place='sunset'))
S('current','nathan-rourke','Nathan Rourke','A Canadian in the middle',{'Country':'Canada','Born':'In Victoria, raised in Oakville, Ontario','Plays':'Quarterback','Team':'BC Lions'},[
 'In Canada there is a big league of its own, the CFL. The field is longer and wider, there are twelve players on each side, and you have only three downs. For a very long time the quarterbacks almost always came from the United States.',
 'Nathan is from here. He wanted to be the one in the middle, the one who decides. He went away to learn, played at a university in Ohio, and came back to the BC Lions.',
 'In 2025 he threw for 5,290 yards. No Canadian quarterback had ever thrown that far in one season. He was chosen as the best player of the league, the first Canadian quarterback since Russ Jackson in 1969.',
 'He got two rings for it. In spring he said he had forgotten about them. The ring he wants is the one you only win together: the Grey Cup.'],
 'Take three tries at something today instead of four. Plan each one before you start. That is Canadian football.',
 ['He also ran more yards than any other quarterback in 2025.','He tried it in the NFL too, and came back.','The BC Lions play in Vancouver.'],
 [('How many downs are there in Canadian football?',['Three','Four','Ten'],0),('What was special about his prize?',['It was made of ice','He was the first Canadian quarterback since 1969','He was the youngest ever'],1),('Which ring does he want?',['A gold ring from a shop','A key ring','The Grey Cup ring'],2)],
 ['CFL','theScore','The Canadian Press'],dict(who='Noah',move='read',place='night'))
S('legend','jim-thorpe','Jim Thorpe','Gold in two different shoes',{'Nation':'Sac and Fox Nation','Born':'1887 in Oklahoma','Played':'Football, baseball, and athletics','Big day':'Two Olympic gold medals, 1912'},[
 'Jim, a boy of the Sac and Fox Nation, could do everything. He ran, he jumped, he threw, and with a football under his arm nobody could catch him. In 1911 his small school beat the famous Harvard team, 18 to 15.',
 'In 1912 he went to the Olympic Games in Stockholm. On the day of a race his shoes were gone. So he looked for others. One was borrowed, one came out of the rubbish. One was too big, so he put on extra socks. In the photo you can see it: two different shoes.',
 'He won two gold medals, in contests with five and with ten sports. Later they were taken away, because he had once earned a few dollars with baseball. Many people thought that was unfair. It took a very long time: in 2022 he was named the only winner again.',
 'He played football as a professional too, and became the first president of the league that is now the NFL.'],
 'Next time something is missing, look around you first. What could you use instead?',
 ['A town in Pennsylvania is called Jim Thorpe.','He also played baseball in the big league.','He is in the Pro Football Hall of Fame.'],
 [('What was special about his shoes in 1912?',['They were golden','They did not match','They could fly'],1),('How many gold medals did he win?',['Two','Ten','None'],0),('What did he become later?',['A king','The first president of the league','A dentist'],1)],
 ['Smithsonian Magazine','University of North Carolina','PBS'],dict(who='Sam',move='run',place='school'))
S('legend','warren-moon','Warren Moon','The long way round, through Edmonton',{'Country':'United States','Born':'November 18, 1956','Played':'Edmonton and the NFL','Titles':'Five Grey Cups in a row'},[
 'Warren was the only boy among six sisters. When he was seven, his father died, and everybody had to help. He learned to cook, to sew and to iron. On Thursdays, before his games, he baked cookies to calm down.',
 'He wanted to be a quarterback. Many people told him to play somewhere else, because in those days teams in the United States hardly trusted Black players with that job. He said no. This is my place.',
 'So he went north, to Edmonton. There he won the Grey Cup in 1978. And in 1979. And in 1980, 1981 and 1982. Five in a row! Nobody has ever done that again.',
 'Then the NFL wanted him after all, and he played there for seventeen seasons. He is the only player who is in both halls of fame, the Canadian one and the American one.'],
 'Bake or cook something simple with your family. Then eat it before you play, and think of Warren.',
 ['He was the first Black quarterback in the Pro Football Hall of Fame.','He was still playing at forty-four.','No team had picked him when he came out of university.'],
 [('What did he bake before games?',['Cookies','Pizza','Bread'],0),('Where did he win five titles in a row?',['In Mexico','In Edmonton','In London'],1),('What did he do when people told him to change his place?',['He gave up','He learned the piano','He stayed a quarterback'],2)],
 ['Pro Football Hall of Fame','The Seattle Times','BlackPast'],dict(who='Jay',move='pass',place='night'))
S('history','the-first-huddle','The first huddle','A secret in the middle of the circle',{'When':'1894','Where':'Washington, D.C.','Who':'Paul Hubbard and his team','Good to know':'They spoke with their hands'},[
 'Before every play, football teams put their heads together in a circle. It is called a huddle. You see it in basketball, in soccer, in volleyball. But who had the idea first?',
 'Paul Hubbard was the quarterback of Gallaudet, a university for deaf students. He and his friends did not shout their plans. They made them with their hands, in sign language. That was a big advantage, as long as the others could not read it.',
 'But then they played against other deaf teams. And those could read every word! So Paul called his friends together, shoulder to shoulder, and made the signs in the middle, where nobody could look in.',
 'People liked to call Paul “the Eel”, because he was so hard to catch. Most people believe that his circle was the first huddle. So the next time you stand in one, you know who to thank.'],
 'Learn one sign today: hold your flat hand at your chin and move it forward. In American Sign Language that means thank you.',
 ['Gallaudet still has a football team.','Its players use sign language on the field to this day.','A huddle is also good for another thing: everybody is listening.'],
 [('What is a huddle?',['A circle before the play','A kind of ball','A song'],0),('How did Paul’s team talk?',['With whistles','With their hands','With drums'],1),('Why did they make a circle?',['It was cold','So others could not see the plan','To dance'],1)],
 ['Smithsonian Magazine','Gallaudet University','Signing Savvy'],dict(who='Leo',move='huddle',place='park'))
S('history','touch-and-tail','Touch and tail','How the flags came into the game',{'When':'Around 1940','Where':'Fort Meade, Maryland','First name':'Touch and tail','Today':'Played all over the world'},[
 'Around 1940 many young soldiers in the United States were waiting in big camps. They wanted to play football. But nobody was allowed to get hurt, and when you tackle each other, somebody always does.',
 'So the men at a camp called Fort Meade tried something else. No tackling! To stop a player, you had to catch what was hanging on him, like a tail. They called it touch and tail.',
 'After the war the soldiers went home, and they took the game with them. They played it in parks and in school yards. In the 1960s there was a first big league, in the city of St. Louis, and in 1971 the first women’s league started in Philadelphia.',
 'Nobody wrote down exactly who had the idea first. But the best ideas are often like that: a few friends, a ball, and the wish that everybody can play.'],
 'Tuck a sock into the back of your trousers on each side. Now play tag, but only the socks count.',
 ['No helmet and no pads: that makes it easy to start.','Flags must hang free. Nobody may tie them or cover them.','Flag football is now played all over the world.'],
 [('What was the first name of the game?',['Touch and tail','Hide and seek','Run and jump'],0),('Why did they stop tackling?',['It was too loud','So nobody got hurt','They had no ball'],1),('What can you use as a flag at home?',['A chair','A spoon','A sock'],2)],
 ['U.S. Army','Under Armour','Wikipedia'],dict(who='Zoe',move='pull',place='park'))
S('history','mcgill-and-harvard','McGill and Harvard','Two teams, two sets of rules',{'When':'May 14 and 15, 1874','Where':'Cambridge, near Boston','Who':'McGill from Montreal and Harvard','Result':'3–0 for Harvard, then 0–0'},[
 'In 1874 the students of McGill University in Montreal travelled to Cambridge, near Boston, to play football against Harvard. When the captains met, they found out something funny: they were not playing the same game at all.',
 'At Harvard the ball was round, and you mostly kicked it. In Montreal you were allowed to pick it up and run with it. What now? They made a deal. One day your rules, one day ours.',
 'The first day went to Harvard, 3 to 0. On the second day they played the Canadian way, and nobody scored. But the players of Harvard had never had so much fun. Running with the ball in your arms! They kept the new rules, and taught them to other universities.',
 'From that, step by step, American football grew. So a piece of the most American game of all came down from Montreal.'],
 'Play a game with a friend. First by your rules, then by theirs. Which rule would you keep?',
 ['People paid fifty cents to watch.','In autumn Harvard came to Montreal to play again.','In those days players wore striped shirts and no helmets.'],
 [('What was different in the Canadian game?',['You could run with the ball','You played at night','You sang'],0),('How did they solve the problem?',['They went home','One day your rules, one day ours','They asked the king'],1),('Who liked the Canadian rules?',['Nobody','The players of Harvard','Only the referee'],1)],
 ['McGill University','CBC','American Heritage'],dict(who='Noah',move='line',place='school'))
S('history','the-fog-bowl','The Fog Bowl','The final that took two days',{'When':'December 1 and 2, 1962','Where':'Toronto','Who':'Winnipeg and Hamilton','Result':'28–27 for Winnipeg'},[
 'The final for the Grey Cup, the biggest football match in Canada. More than thirty thousand people sat in the stadium in Toronto, right next to the lake. At first you could still see everything. Then something grey crept in from the water.',
 'It was fog. It got thicker and thicker. The people high up could not see the field any more. The players kicked the ball, and it was gone, and then it dropped out of the grey right in front of somebody’s nose.',
 'It was 28 to 27 for Winnipeg, so close that anything could happen. But with about nine and a half minutes to go, the referee stopped the match. Go home, everybody. We finish tomorrow.',
 'The next day they came back and played the last minutes. Nobody scored again, and Winnipeg had won by one single point. It is the only Grey Cup that was ever stopped in the middle. One player said: I waited seven years for a final, and then I got two in two days.'],
 'Throw a ball to a friend with one eye closed. Then use both eyes. Now you know why the fog was a problem.',
 ['The Grey Cup has nothing to do with the grey fog. It is named after a man called Earl Grey.','The first Grey Cup was played in 1909.','That trophy was not even ready then. The winners had to wait until March.'],
 [('What stopped the match?',['Fog','A dog','Snow'],0),('How long did the final take?',['One hour','Two days','A week'],1),('By how many points did Winnipeg win?',['One','Ten','Twenty-seven'],0)],
 ['Canada’s History','National Weather Service','The Canadian Encyclopedia'],dict(who='Tia',move='fog',place='sunset'))
print(S.n)
