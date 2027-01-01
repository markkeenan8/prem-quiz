/* Answer-bank coverage and current-era additions. Keep aliases beside canonical answers. */
(() => {
  const replace = (index, prompt, tiers) => {
    const q = window.QUESTIONS[index];
    if (!q) throw new Error(`Missing question ${index + 1}`);
    q[1] = prompt;
    q[2] = tiers[0].join('|'); q[3] = tiers[1].join('|'); q[4] = tiers[2].join('|');
  };
  const add = rows => window.QUESTIONS.push(...rows.map(([topic, prompt, ...tiers]) => [topic, prompt, ...tiers]));

  replace(0, 'Name a club that has played in the Premier League.', [
    ['Manchester United:Man Utd', 'Liverpool', 'Arsenal', 'Chelsea', 'Manchester City:Man City', 'Tottenham Hotspur:Tottenham:Spurs', 'Everton', 'Newcastle United:Newcastle', 'Aston Villa:Villa', 'West Ham United:West Ham', 'Leicester City:Leicester', 'Blackburn Rovers:Blackburn', 'Southampton', 'Middlesbrough', 'Leeds United:Leeds', 'Norwich City:Norwich', 'Nottingham Forest:Forest'],
    ['Brighton & Hove Albion:Brighton', 'Fulham', 'Brentford', 'AFC Bournemouth:Bournemouth', 'Wolverhampton Wanderers:Wolves', 'Burnley', 'Watford', 'Crystal Palace', 'Bolton Wanderers:Bolton', 'Wigan Athletic:Wigan', 'Blackpool', 'Birmingham City:Birmingham', 'West Bromwich Albion:West Brom', 'Stoke City:Stoke', 'Portsmouth', 'Ipswich Town:Ipswich', 'Sunderland'],
    ['Reading', 'Hull City:Hull', 'Cardiff City:Cardiff', 'Swansea City:Swansea', 'Huddersfield Town:Huddersfield', 'Sheffield United', 'Sheffield Wednesday', 'Oldham Athletic:Oldham', 'Queens Park Rangers:QPR', 'Charlton Athletic:Charlton', 'Barnsley', 'Bradford City:Bradford', 'Derby County:Derby', 'Luton Town:Luton', 'Coventry City:Coventry', 'Wimbledon']
  ]);
  replace(1, 'Name a London-area club that has played in the Premier League.', [
    ['Arsenal', 'Chelsea', 'Tottenham Hotspur:Tottenham:Spurs', 'West Ham United:West Ham'],
    ['Crystal Palace', 'Fulham', 'Brentford', 'Charlton Athletic:Charlton'],
    ['Queens Park Rangers:QPR', 'Wimbledon', 'Watford']
  ]);
  replace(8, 'Name a South Yorkshire club that has played in the Premier League.', [
    ['Sheffield United'],
    ['Barnsley', 'Sheffield Wednesday'],
    []
  ]);
  replace(11, 'Name an original Premier League club from the 1992/93 season.', [
    ['Arsenal', 'Aston Villa:Villa', 'Blackburn Rovers:Blackburn', 'Chelsea', 'Coventry City:Coventry', 'Crystal Palace', 'Everton', 'Ipswich Town:Ipswich'],
    ['Leeds United:Leeds', 'Liverpool', 'Manchester City:Man City', 'Manchester United:Man Utd', 'Middlesbrough', 'Norwich City:Norwich', 'Nottingham Forest:Forest'],
    ['Oldham Athletic:Oldham', 'Queens Park Rangers:QPR', 'Sheffield United', 'Sheffield Wednesday', 'Southampton', 'Tottenham Hotspur:Tottenham', 'Wimbledon']
  ]);
  replace(12, rowsPrompt(12), [
    ['Brentford', 'Brighton & Hove Albion:Brighton', 'AFC Bournemouth:Bournemouth'],
    ['Burnley', 'Birmingham City:Birmingham', 'Blackburn Rovers:Blackburn', 'Blackpool', 'Bolton Wanderers:Bolton'],
    ['Barnsley', 'Bradford City:Bradford']
  ]);
  replace(13, rowsPrompt(13), [
    ['Manchester United:Man Utd', 'Newcastle United:Newcastle'],
    ['Leeds United:Leeds', 'Sheffield United'],
    ['West Ham United:West Ham']
  ]);
  replace(14, rowsPrompt(14), [
    ['Manchester City:Man City'],
    ['Leicester City:Leicester', 'Norwich City:Norwich', 'Swansea City:Swansea'],
    ['Cardiff City:Cardiff', 'Birmingham City:Birmingham', 'Bradford City:Bradford', 'Hull City:Hull', 'Coventry City:Coventry', 'Stoke City:Stoke']
  ]);
  replace(23, 'Name a Premier League stadium in Tyne and Wear or Teesside.', [
    ['St James’ Park:St James Park'],
    ['Riverside Stadium'],
    ['Stadium of Light']
  ]);
  replace(26, rowsPrompt(26), [
    ['Teddy Sheringham', 'Andrew Cole', 'Alan Shearer', 'Michael Owen', 'Thierry Henry', 'Didier Drogba', 'Cristiano Ronaldo', 'Mohamed Salah', 'Harry Kane'],
    ['Dwight Yorke', 'Jimmy Floyd Hasselbaink', 'Kevin Phillips', 'Ruud van Nistelrooy', 'Nicolas Anelka', 'Robin van Persie', 'Sergio Agüero', 'Jamie Vardy', 'Son Heung-min'],
    ['Dion Dublin', 'Chris Sutton', 'Carlos Tevez', 'Dimitar Berbatov', 'Luis Suárez', 'Pierre-Emerick Aubameyang', 'Sadio Mané', 'Erling Haaland']
  ]);
  replace(27, rowsPrompt(27), [
    ['Alan Shearer', 'Thierry Henry', 'Cristiano Ronaldo', 'Kevin De Bruyne', 'Mohamed Salah', 'Erling Haaland', 'Bruno Fernandes'],
    ['Peter Schmeichel', 'Michael Owen', 'Dwight Yorke', 'Kevin Phillips', 'Patrick Vieira', 'Freddie Ljungberg', 'Ruud van Nistelrooy'],
    ['Frank Lampard', 'Nemanja Vidić', 'Wayne Rooney', 'Vincent Kompany', 'Gareth Bale', 'Luis Suárez', 'Eden Hazard', 'Jamie Vardy', 'N’Golo Kanté', 'Virgil van Dijk', 'Ruben Dias', 'Phil Foden']
  ]);
  replace(32, rowsPrompt(32), [
    ['Cristiano Ronaldo', 'Bruno Fernandes', 'Bernardo Silva', 'Rúben Dias', 'Diogo Jota'],
    ['João Moutinho', 'Nani', 'Ricardo Carvalho', 'João Cancelo', 'Matheus Nunes'],
    ['José Bosingwa', 'Tiago', 'André Gomes', 'Raúl Meireles', 'Hélder Postiga']
  ]);
  replace(48, rowsPrompt(48), [
    ['Alex Ferguson', 'Pep Guardiola', 'José Mourinho', 'Arsène Wenger', 'Jürgen Klopp'],
    ['Carlo Ancelotti', 'Claudio Ranieri', 'Roberto Mancini', 'Manuel Pellegrini', 'Antonio Conte', 'Arne Slot'],
    ['Kenny Dalglish']
  ]);
  replace(49, rowsPrompt(49), [
    ['Pep Guardiola', 'José Mourinho', 'Jürgen Klopp', 'Carlo Ancelotti'],
    ['Arsène Wenger', 'Claudio Ranieri', 'Roberto Mancini', 'Manuel Pellegrini'],
    ['Antonio Conte', 'Arne Slot']
  ]);
  replace(53, rowsPrompt(53), [
    ['José Mourinho', 'David Moyes', 'Harry Redknapp', 'Sam Allardyce', 'Roy Hodgson', 'Mark Hughes'],
    ['Alan Pardew', 'Rafael Benítez', 'Brendan Rodgers', 'Roberto Mancini', 'Claudio Ranieri', 'Carlo Ancelotti'],
    ['Graham Potter', 'Mauricio Pochettino', 'Unai Emery', 'Nuno Espírito Santo', 'Marco Silva', 'Steve Bruce']
  ]);
  replace(55, rowsPrompt(55), [
    ['José Mourinho', 'Carlo Ancelotti', 'Antonio Conte', 'Claudio Ranieri', 'Avram Grant'],
    ['Roberto Di Matteo', 'Thomas Tuchel', 'Rafael Benítez', 'Graham Potter', 'Frank Lampard', 'Maurizio Sarri'],
    ['Guus Hiddink', 'André Villas-Boas', 'Luiz Felipe Scolari', 'Gianluca Vialli', 'Glen Hoddle', 'Enzo Maresca']
  ]);
  replace(57, rowsPrompt(57), [
    ['Alex Ferguson', 'José Mourinho'],
    ['David Moyes', 'Louis van Gaal', 'Ole Gunnar Solskjær'],
    ['Ralf Rangnick', 'Erik ten Hag', 'Ruben Amorim', 'Ryan Giggs', 'Michael Carrick']
  ]);
  replace(61, rowsPrompt(61), [
    ['1992–93', '1993–94', '1994–95', '1995–96'],
    ['1996–97', '1997–98', '1998–99', '1999–00'],
    ['2000–01', '2001–02']
  ]);
  replace(63, 'Name an inaugural Premier League club that later left the top division.', [
    ['Oldham Athletic:Oldham', 'Wimbledon'],
    ['Norwich City:Norwich', 'Sheffield Wednesday', 'Coventry City:Coventry'],
    ['Queens Park Rangers:QPR', 'Ipswich Town:Ipswich', 'Nottingham Forest:Forest']
  ]);
  replace(64, 'Name a club relegated from the Premier League during the 2020s.', [
    ['Leeds United:Leeds', 'Southampton', 'Leicester City:Leicester'],
    ['Burnley', 'Watford', 'Norwich City:Norwich'],
    ['Sheffield United', 'Luton Town:Luton', 'Ipswich Town:Ipswich']
  ]);
  replace(95, 'Name a Premier League club whose full name ends in “United”.', [
    ['Manchester United:Man Utd', 'Newcastle United:Newcastle'],
    ['West Ham United:West Ham', 'Sheffield United'],
    ['Leeds United:Leeds']
  ]);
  replace(69, 'Name an official award given at the end of a Premier League season.', [
    ['Golden Boot', 'Golden Glove', 'Player of the Season'],
    ['Manager of the Season', 'Young Player of the Season', 'Playmaker Award'],
    ['Save of the Season', 'Goal of the Season']
  ]);
  replace(70, rowsPrompt(70), [
    ['Erling Haaland', 'Andy Cole', 'Alan Shearer'],
    ['Mohamed Salah', 'Harry Kane', 'Cristiano Ronaldo'],
    ['Luis Suárez']
  ]);
  replace(71, rowsPrompt(71), [
    ['Thierry Henry', 'Mohamed Salah', 'Alan Shearer', 'Harry Kane', 'Erling Haaland'],
    ['Robin van Persie', 'Didier Drogba', 'Jimmy Floyd Hasselbaink', 'Michael Owen'],
    ['Ruud van Nistelrooy']
  ]);
  replace(72, rowsPrompt(72), [
    ['Alan Shearer', 'Harry Kane', 'Wayne Rooney', 'Mohamed Salah', 'Sergio Agüero', 'Frank Lampard'],
    ['Thierry Henry', 'Andy Cole', 'Robbie Fowler', 'Jermain Defoe', 'Les Ferdinand', 'Jamie Vardy'],
    ['Peter Crouch', 'Steven Gerrard', 'Ryan Giggs', 'Erling Haaland']
  ]);
  replace(83, 'Name a club promoted to the Premier League during the 2020s.', [
    ['Leeds United:Leeds', 'Brentford', 'Leicester City:Leicester'],
    ['Fulham', 'AFC Bournemouth:Bournemouth', 'Burnley', 'Southampton'],
    ['Luton Town:Luton', 'Ipswich Town:Ipswich', 'Sunderland']
  ]);
  replace(97, 'Name a Premier League club that has reached an FA Cup final since 2000.', [
    ['Arsenal', 'Chelsea', 'Manchester United:Man Utd'],
    ['Liverpool', 'Manchester City:Man City', 'Tottenham Hotspur:Tottenham'],
    ['Everton', 'West Ham United:West Ham', 'Crystal Palace', 'Aston Villa:Villa', 'Leicester City:Leicester']
  ]);
  replace(98, 'Name a club known for a Premier League derby rivalry.', [
    ['Manchester United:Man Utd', 'Liverpool', 'Arsenal', 'Chelsea'],
    ['Tottenham Hotspur:Tottenham', 'Manchester City:Man City', 'Everton', 'Newcastle United:Newcastle'],
    ['West Ham United:West Ham', 'Aston Villa:Villa', 'Sunderland', 'Brighton & Hove Albion:Brighton']
  ]);
  replace(100, 'Name a Yorkshire club that has played in the Premier League.', [
    ['Leeds United:Leeds', 'Sheffield United'],
    ['Bradford City:Bradford', 'Huddersfield Town:Huddersfield'],
    ['Sheffield Wednesday', 'Barnsley', 'Hull City:Hull']
  ]);
  replace(104, 'Name a Premier League club from a coastal city or town.', [
    ['Liverpool', 'Brighton & Hove Albion:Brighton', 'AFC Bournemouth:Bournemouth'],
    ['Southampton', 'Portsmouth', 'Sunderland', 'Newcastle United:Newcastle'],
    ['Blackpool', 'Cardiff City:Cardiff', 'Swansea City:Swansea', 'Middlesbrough']
  ]);
  replace(107, 'Name a club from East Anglia or the East of England that has played in the Premier League.', [
    ['Norwich City:Norwich'],
    ['Ipswich Town:Ipswich', 'Watford'],
    ['Luton Town:Luton']
  ]);
  replace(108, 'Name a Premier League club that has won the League Cup since 2000.', [
    ['Manchester United:Man Utd', 'Liverpool', 'Manchester City:Man City'],
    ['Chelsea', 'Tottenham Hotspur:Tottenham:Spurs'],
    ['Leicester City:Leicester', 'Birmingham City:Birmingham', 'Middlesbrough']
  ]);
  replace(109, 'Name a current or former Premier League ground that opened in 2010 or later.', [
    ['Tottenham Hotspur Stadium', 'Amex Stadium:American Express Stadium'],
    ['London Stadium:Olympic Stadium', 'Gtech Community Stadium:Brentford Community Stadium'],
    ['Hill Dickinson Stadium']
  ]);

  function rowsPrompt(index) { return window.QUESTIONS[index][1]; }

  add([
    ['Players','Name a player among the Premier League’s all-time appearance leaders.','James Milner|Gareth Barry|Ryan Giggs','Frank Lampard|David James|Gary Speed','Emile Heskey|Mark Schwarzer|Jamie Carragher|Phil Neville'],
    ['Players','Name a player among the Premier League’s all-time assist leaders.','Ryan Giggs|Kevin De Bruyne|Cesc Fàbregas','Wayne Rooney|Frank Lampard|Mohamed Salah','Dennis Bergkamp|David Silva|Steven Gerrard|James Milner'],
    ['Players','Name a player with at least 150 Premier League goals.','Alan Shearer|Harry Kane|Wayne Rooney','Mohamed Salah|Andrew Cole|Sergio Agüero','Frank Lampard|Thierry Henry|Robbie Fowler|Jermain Defoe'],
    ['Players','Name a Premier League Golden Boot winner from the 2020s.','Mohamed Salah|Erling Haaland|Harry Kane','Jamie Vardy|Son Heung-min','Sadio Mané|Pierre-Emerick Aubameyang'],
    ['Players','Name a Premier League Player of the Season winner from 2019/20 onward.','Kevin De Bruyne|Mohamed Salah|Erling Haaland|Bruno Fernandes','Ruben Dias|Phil Foden',''],
    ['Players','Name a Premier League Young Player of the Season winner.','Phil Foden|Erling Haaland|Cole Palmer','Trent Alexander-Arnold|Ryan Gravenberch|Nico O’Reilly',''],
    ['Players','Name a Premier League Golden Glove winner from 2015 onward.','David de Gea|Ederson|Alisson Becker','Petr Čech|David Raya|Jordan Pickford','Matz Sels|Édouard Mendy|Joe Hart'],
    ['Players','Name a player who won a Premier League award in 2025/26.','Erling Haaland|Bruno Fernandes','David Raya','Nico O’Reilly'],
    ['Players','Name a player who has recorded 20 or more assists in a Premier League season.','Thierry Henry|Kevin De Bruyne|Mohamed Salah','',''],
    ['Players','Name a World Cup winner who has played in the Premier League.','Paul Pogba|N’Golo Kanté|Olivier Giroud','Hugo Lloris|Raphaël Varane|David Silva','Fernando Torres|Cesc Fàbregas|Gilberto Silva'],
    ['Players','Name a player who won a Premier League title during the 2010s or 2020s.','Mohamed Salah|Kevin De Bruyne|Erling Haaland|Virgil van Dijk|Rodri','Jordan Henderson|Phil Foden|Bernardo Silva','Rúben Dias|Sergio Agüero|Jamie Vardy|N’Golo Kanté'],
    ['Players','Name a Japanese player who has played in the Premier League.','Kaoru Mitoma|Takehiro Tomiyasu','Shinji Kagawa|Takumi Minamino','Junichi Inamoto|Maya Yoshida'],
    ['Players','Name a South Korean player who has played in the Premier League.','Son Heung-min|Park Ji-sung','Hwang Hee-chan|Ki Sung-yueng','Lee Chung-yong'],
    ['Players','Name a German player who has played in the Premier League.','Mesut Özil|Ilkay Gündogan|Kai Havertz','Michael Ballack|Leroy Sané|Per Mertesacker','Robert Huth|Jens Lehmann'],
    ['Players','Name an Argentine player who has played in the Premier League.','Sergio Agüero|Carlos Tevez|Emiliano Martínez','Pablo Zabaleta|Julián Álvarez|Enzo Fernández','Ángel Di María|Alejandro Garnacho|Marcos Rojo'],
    ['Players','Name a Uruguayan player who has played in the Premier League.','Luis Suárez|Darwin Núñez','Edinson Cavani|Rodrigo Bentancur','Diego Forlán|Gus Poyet'],
    ['Players','Name a Brazilian player who has played in the Premier League.','Alisson Becker|Ederson|Gabriel Jesus','Roberto Firmino|Willian|Richarlison','Fernandinho|Lucas Moura|Gilberto Silva|Casemiro'],
    ['Players','Name a Danish player who has played in the Premier League.','Christian Eriksen|Peter Schmeichel','Kasper Schmeichel|Pierre-Emile Højbjerg','Daniel Agger|Thomas Gravesen|Brian Laudrup'],
    ['Players','Name a Swedish player who has played in the Premier League.','Zlatan Ibrahimović|Alexander Isak','Freddie Ljungberg|Dejan Kulusevski','Henrik Larsson|Anders Limpar|Johan Elmander'],
    ['Players','Name a Nigerian player who has played in the Premier League.','Alex Iwobi|Kanu|John Obi Mikel','Victor Moses|Kelechi Iheanacho|Yakubu','Taiwo Awoniyi|Odion Ighalo|Joseph Yobo'],
    ['Players','Name an Ivorian player who has played in the Premier League.','Didier Drogba|Yaya Touré|Kolo Touré','Wilfried Zaha|Nicolas Pépé','Emmanuel Eboué|Salomon Kalou|Maxwel Cornet'],
    ['Players','Name a Ghanaian player who has played in the Premier League.','Michael Essien|Thomas Partey','Mohammed Kudus|Jordan Ayew','Asamoah Gyan|Tony Yeboah|Sulley Muntari'],
    ['Players','Name a Scottish player who has played in the Premier League.','Andy Robertson|John McGinn|Scott McTominay','Darren Fletcher|James McFadden|Kieran Tierney','Billy Gilmour|Gary McAllister|Gordon Strachan'],
    ['Players','Name a Republic of Ireland player who has played in the Premier League.','Roy Keane|Robbie Keane|Shay Given','Damien Duff|Richard Dunne|Seamus Coleman','James McClean|Stephen Ireland|Kevin Doyle'],
    ['Players','Name a player who has played for both Manchester clubs in the Premier League.','Carlos Tevez','Peter Schmeichel','Owen Hargreaves'],
    ['Players','Name a player who has played for both Arsenal and Manchester City in the Premier League.','Samir Nasri|Gaël Clichy|Kolo Touré','Emmanuel Adebayor|Bacary Sagna','Patrick Vieira'],
    ['Players','Name a player who has played for both Liverpool and Chelsea in the Premier League.','Mohamed Salah|Fernando Torres','Daniel Sturridge|Joe Cole|Yossi Benayoun','Raúl Meireles|Victor Moses|Boudewijn Zenden'],
    ['Players','Name a player who has played for both Arsenal and Chelsea in the Premier League.','Ashley Cole|Cesc Fàbregas|Petr Čech','Olivier Giroud|Willian|David Luiz','Nicolas Anelka|William Gallas|Lassana Diarra'],
    ['Players','Name a player who has appeared for three or more Premier League clubs.','James Milner|Andy Cole|Jermain Defoe','Nicolas Anelka|Romelu Lukaku|Craig Bellamy','Peter Crouch|Mark Hughes|Robbie Keane|Emmanuel Adebayor'],
    ['Players','Name a Premier League player who scored 20 or more goals in a season during the 2020s.','Mohamed Salah|Erling Haaland|Harry Kane','Son Heung-min|Jamie Vardy|Alexander Isak','Ollie Watkins|Cole Palmer|Bukayo Saka'],
    ['Managers','Name a manager who has won the Premier League title in the 2020s.','Pep Guardiola|Jürgen Klopp|Arne Slot','',''],
    ['Managers','Name a manager who has won the Premier League and managed in another major European league.','Pep Guardiola|José Mourinho|Carlo Ancelotti','Jürgen Klopp|Arsène Wenger|Antonio Conte','Roberto Mancini|Manuel Pellegrini|Arne Slot'],
    ['History','Name a Premier League champion during the 2010s or 2020s.','Manchester City|Liverpool|Manchester United','Chelsea|Leicester City',''],
    ['Stadiums','Name a Premier League ground opened in 2010 or later.','Tottenham Hotspur Stadium|Amex Stadium','London Stadium|Gtech Community Stadium','Hill Dickinson Stadium'],
    ['History','Name a Premier League champion from the 2010s.','Manchester United|Manchester City|Chelsea|Leicester City','','']
  ]);

})();
