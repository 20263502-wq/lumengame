const $=id=>document.getElementById(id);
// ==================== 게임 데이터 ====================
// 색상은 RGB 비트값: 빨강=1, 초록=2, 파랑=4
const COLOR_HEX={0:"#aebfe0",1:"#ff4f7b",2:"#4dffb0",3:"#ffe14d",4:"#5b8cff",5:"#e56cff",6:"#4df0ff",7:"#ffffff"};
const COLOR_NAME={1:"빨강",2:"초록",3:"노랑",4:"파랑",5:"자홍",6:"시안",7:"하양"};
const GEM={R:"#ff4f7b",G:"#4dffb0",B:"#5b8cff"};
const STAGES=[{"name":"FIRST LIGHT","desc":"빨강 블록을 빛의 길목에 놓아 빨강 도착점에 닿게 하세요. 블록을 격자로 드래그하거나, 선택한 뒤 빈 칸을 클릭하세요.","size":5,"sources":[[3,0,"E"]],"targets":[[3,4,1]],"walls":[],"stock":["R"],"sol":[[3,1,"R"]]},{"name":"WARM GLOW","desc":"색은 더해집니다. 블록을 모두 지나가면 빛이 그 색들의 합이 돼요. (빨강+초록=노랑 등)","size":5,"sources":[[1,0,"E"]],"targets":[[1,4,3]],"walls":[],"stock":["G","R"],"sol":[[1,2,"G"],[1,3,"R"]]},{"name":"WHITE SIGNAL","desc":"빨강·초록·파랑을 모두 지나면 하양이 됩니다. 필요한 색을 도착점에서 확인하세요.","size":5,"sources":[[1,0,"E"]],"targets":[[1,4,7]],"walls":[],"stock":["B","G","R"],"sol":[[1,1,"B"],[1,2,"R"],[1,3,"G"]]},{"name":"FIRST BEND","desc":"거울을 놓고 클릭해 ╱ ╲ 방향을 바꿔 보세요. 빛을 도착점으로 꺾을 수 있어요.","size":6,"sources":[[2,0,"E"]],"targets":[[1,3,2]],"walls":[],"stock":["G","M"],"sol":[[2,1,"G"],[2,3,"M","/"]]},{"name":"TWIN BEAMS","desc":"광선 2개 · 거울 1개 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":6,"sources":[[2,0,"E"],[4,0,"E"]],"targets":[[5,4,5],[4,2,1]],"walls":[],"stock":["R","R","B","M"],"sol":[[2,3,"R"],[2,4,"M","\\"],[4,4,"B"],[4,1,"R"]]},{"name":"MIRROR TURN","desc":"광선 2개 · 거울 1개 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":6,"sources":[[2,5,"W"],[1,0,"E"]],"targets":[[0,3,4],[1,2,1]],"walls":[],"stock":["M","R","B"],"sol":[[2,3,"M","\\"],[1,3,"B"],[1,1,"R"]]},{"name":"PRISM PATH","desc":"광선 2개 · 거울 2개 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":6,"sources":[[1,0,"E"],[3,0,"E"]],"targets":[[0,0,7],[3,5,2]],"walls":[],"stock":["B","M","G","R","M","G"],"sol":[[1,1,"R"],[1,2,"B"],[1,3,"G"],[1,4,"M","/"],[0,4,"M","\\"],[3,3,"G"]]},{"name":"COLOR MIX","desc":"광선 2개 · 거울 2개 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":7,"sources":[[5,0,"E"],[4,0,"E"]],"targets":[[6,5,5],[4,3,3]],"walls":[],"stock":["M","B","G","M","R","R"],"sol":[[5,2,"B"],[5,3,"M","\\"],[6,3,"M","\\"],[6,4,"R"],[4,1,"G"],[4,2,"R"]]},{"name":"STONE WALL","desc":"소용돌이치는 어둠의 벽은 빛을 삼킵니다. 벽을 피해 길을 만드세요.","size":7,"sources":[[0,1,"S"],[6,4,"N"]],"targets":[[6,0,7],[4,4,4]],"walls":[[4,5]],"stock":["R","G","M","B","M","B"],"sol":[[1,1,"R"],[2,1,"G"],[4,1,"B"],[5,1,"M","/"],[5,0,"M","/"],[5,4,"B"]]},{"name":"CYAN CURRENT","desc":"광선 3개 · 거울 3개 · 어둠의 벽 2칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":7,"sources":[[0,5,"S"],[3,0,"E"],[6,1,"N"]],"targets":[[4,6,3],[2,4,6],[4,1,1]],"walls":[[1,6],[0,0]],"stock":["B","R","M","M","G","R","G","M"],"sol":[[2,5,"G"],[3,5,"R"],[6,5,"M","\\"],[6,6,"M","/"],[3,1,"B"],[3,2,"G"],[3,4,"M","/"],[5,1,"R"]]},{"name":"TRIPLE SPECTRUM","desc":"광선 3개 · 거울 3개 · 어둠의 벽 2칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":7,"sources":[[4,6,"W"],[5,6,"W"],[3,6,"W"]],"targets":[[0,5,6],[5,2,7],[3,1,3]],"walls":[[5,0],[6,0]],"stock":["M","M","M","G","G","B","B","R","R","G"],"sol":[[4,5,"B"],[4,0,"M","\\"],[2,0,"M","/"],[2,1,"G"],[2,5,"M","/"],[5,5,"G"],[5,4,"R"],[5,3,"B"],[3,5,"G"],[3,3,"R"]]},{"name":"ZIGZAG","desc":"광선 3개 · 거울 3개 · 어둠의 벽 3칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":8,"sources":[[5,0,"E"],[0,3,"S"],[7,1,"N"]],"targets":[[4,4,6],[1,0,4],[6,7,7]],"walls":[[6,0],[0,1],[2,7]],"stock":["B","R","B","M","M","G","M","G","B"],"sol":[[5,1,"G"],[5,2,"B"],[5,4,"M","/"],[1,3,"M","/"],[1,2,"B"],[6,1,"M","/"],[6,2,"G"],[6,4,"R"],[6,6,"B"]]},{"name":"HIDDEN ROUTE","desc":"광선 3개 · 거울 4개 · 어둠의 벽 3칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":8,"sources":[[6,7,"W"],[3,7,"W"],[0,5,"S"]],"targets":[[0,1,2],[5,6,7],[2,5,1]],"walls":[[3,1],[4,5],[4,0]],"stock":["M","R","B","G","G","M","M","R","M"],"sol":[[6,2,"M","\\"],[3,2,"G"],[0,2,"M","\\"],[3,6,"B"],[3,5,"R"],[3,4,"M","/"],[5,4,"M","\\"],[5,5,"G"],[1,5,"R"]]},{"name":"CROSSROADS","desc":"광선 3개 · 거울 4개 · 어둠의 벽 4칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":8,"sources":[[6,7,"W"],[0,5,"S"],[0,4,"S"]],"targets":[[5,3,7],[2,7,1],[5,4,3]],"walls":[[7,3],[7,5],[7,0],[4,7]],"stock":["M","R","M","M","R","G","B","M","R","G"],"sol":[[6,4,"B"],[6,1,"M","\\"],[3,1,"R"],[1,1,"M","/"],[1,2,"G"],[1,3,"M","\\"],[2,5,"M","\\"],[2,6,"R"],[2,4,"G"],[4,4,"R"]]},{"name":"SPECTRUM HALL","desc":"광선 4개 · 거울 4개 · 어둠의 벽 4칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":8,"sources":[[7,4,"N"],[1,0,"E"],[5,7,"W"],[0,2,"S"]],"targets":[[7,0,6],[6,1,7],[5,5,1],[3,2,4]],"walls":[[3,0],[4,2],[0,4],[1,7]],"stock":["R","M","B","B","B","M","R","M","G","G","M"],"sol":[[5,4,"B"],[2,4,"M","\\"],[2,3,"M","/"],[7,3,"M","/"],[7,1,"G"],[1,1,"M","\\"],[2,1,"B"],[3,1,"R"],[4,1,"G"],[5,6,"R"],[2,2,"B"]]},{"name":"ECHO CHAMBER","desc":"광선 4개 · 거울 5개 · 어둠의 벽 6칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":9,"sources":[[8,3,"N"],[6,0,"E"],[0,3,"S"],[8,5,"N"]],"targets":[[5,7,6],[3,2,7],[1,8,2],[5,4,5]],"walls":[[7,0],[1,2],[7,1],[3,0],[8,0],[6,8]],"stock":["G","M","B","G","B","R","R","M","M","M","G","M","B"],"sol":[[7,3,"G"],[2,3,"M","/"],[2,5,"B"],[2,7,"M","\\"],[6,1,"B"],[6,2,"M","/"],[5,2,"R"],[4,2,"G"],[1,3,"M","\\"],[1,5,"G"],[7,5,"R"],[6,5,"B"],[5,5,"M","\\"]]},{"name":"LIGHT MAZE","desc":"광선 4개 · 거울 5개 · 어둠의 벽 6칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":9,"sources":[[6,0,"E"],[3,8,"W"],[3,0,"E"],[0,4,"S"]],"targets":[[8,6,2],[1,7,6],[7,4,3],[2,4,1]],"walls":[[4,1],[2,7],[2,2],[8,1],[7,7],[1,2]],"stock":["M","M","M","R","G","M","M","R","B","G","G"],"sol":[[6,3,"M","\\"],[8,3,"M","\\"],[8,5,"G"],[3,7,"G"],[3,6,"M","\\"],[2,6,"B"],[1,6,"M","/"],[3,4,"M","\\"],[4,4,"G"],[5,4,"R"],[1,4,"R"]]},{"name":"NEON BRIDGE","desc":"광선 4개 · 거울 6개 · 어둠의 벽 6칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":9,"sources":[[7,0,"E"],[0,6,"S"],[4,8,"W"],[0,4,"S"]],"targets":[[8,7,7],[0,2,1],[2,8,4],[5,4,3]],"walls":[[5,5],[3,1],[1,1],[4,0],[0,8],[3,0]],"stock":["R","M","R","M","G","B","M","B","M","R","M","M","G"],"sol":[[7,2,"M","\\"],[8,2,"M","\\"],[8,4,"R"],[8,5,"G"],[8,6,"B"],[5,6,"R"],[6,6,"M","/"],[6,2,"M","\\"],[4,7,"M","\\"],[3,7,"B"],[2,7,"M","/"],[3,4,"R"],[4,4,"G"]]},{"name":"FOUR WINDS","desc":"광선 4개 · 거울 6개 · 어둠의 벽 7칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":9,"sources":[[1,0,"E"],[7,0,"E"],[4,0,"E"],[2,0,"E"]],"targets":[[6,8,7],[8,3,3],[2,4,2],[2,3,5]],"walls":[[6,5],[3,5],[3,1],[8,0],[1,8],[0,7],[0,8]],"stock":["M","R","G","G","M","B","B","R","M","M","R","M","G","M"],"sol":[[1,1,"G"],[1,5,"B"],[1,6,"M","\\"],[4,6,"M","\\"],[4,7,"R"],[4,8,"M","\\"],[7,1,"G"],[7,2,"R"],[7,6,"M","\\"],[8,6,"M","/"],[4,2,"G"],[4,4,"M","/"],[2,1,"B"],[2,2,"R"]]},{"name":"AURORA","desc":"광선 5개 · 거울 7개 · 어둠의 벽 9칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":10,"sources":[[4,9,"W"],[6,0,"E"],[2,0,"E"],[3,9,"W"],[1,0,"E"]],"targets":[[0,4,7],[7,7,6],[5,1,3],[3,6,5],[1,3,1]],"walls":[[7,0],[2,8],[5,0],[7,6],[2,7],[9,8],[9,4],[8,2],[0,8]],"stock":["R","G","G","B","B","B","M","R","R","M","R","M","M","G","M","M","M"],"sol":[[4,4,"B"],[4,2,"M","\\"],[2,2,"M","/"],[2,3,"R"],[2,4,"M","/"],[1,4,"G"],[6,1,"B"],[6,2,"G"],[6,5,"M","/"],[5,5,"M","/"],[5,7,"M","\\"],[2,1,"M","\\"],[3,1,"R"],[4,1,"G"],[3,8,"R"],[3,7,"B"],[1,2,"R"]]},{"name":"CRYSTAL CAVE","desc":"광선 5개 · 거울 7개 · 어둠의 벽 10칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":10,"sources":[[9,1,"N"],[6,9,"W"],[0,5,"S"],[0,6,"S"],[9,7,"N"]],"targets":[[0,4,7],[1,9,4],[5,6,3],[3,6,6],[7,7,2]],"walls":[[5,0],[3,2],[0,1],[9,8],[2,2],[8,9],[7,4],[6,4],[8,4],[8,5]],"stock":["G","R","B","M","M","M","M","B","M","G","M","B","R","M","G","G"],"sol":[[8,1,"B"],[6,1,"R"],[2,1,"M","\\"],[2,0,"M","\\"],[1,0,"M","/"],[1,1,"G"],[1,4,"M","/"],[6,8,"B"],[6,7,"M","\\"],[1,7,"M","/"],[1,5,"R"],[3,5,"G"],[5,5,"M","\\"],[1,6,"G"],[2,6,"B"],[8,7,"G"]]},{"name":"FIVE FLAMES","desc":"광선 5개 · 거울 8개 · 어둠의 벽 10칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":10,"sources":[[4,9,"W"],[6,9,"W"],[9,4,"N"],[2,0,"E"],[9,3,"N"]],"targets":[[8,0,7],[5,2,6],[9,6,2],[0,6,4],[7,3,4]],"walls":[[1,4],[4,0],[5,7],[8,7],[3,8],[8,9],[1,7],[2,7],[2,4],[2,6]],"stock":["G","M","M","M","G","B","B","M","G","R","M","M","B","M","B","M"],"sol":[[4,7,"G"],[4,6,"B"],[4,1,"M","/"],[5,1,"R"],[8,1,"M","/"],[6,7,"B"],[6,5,"G"],[6,3,"M","\\"],[5,3,"M","\\"],[8,4,"M","/"],[8,5,"G"],[8,6,"M","\\"],[2,1,"M","/"],[0,1,"M","/"],[0,3,"B"],[8,3,"B"]]},{"name":"LABYRINTH","desc":"광선 5개 · 거울 8개 · 어둠의 벽 11칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":10,"sources":[[0,5,"S"],[2,9,"W"],[6,0,"E"],[2,0,"E"],[0,4,"S"]],"targets":[[8,8,7],[4,6,6],[7,2,1],[5,1,3],[8,7,5]],"walls":[[5,2],[2,6],[6,8],[3,6],[7,1],[9,4],[9,0],[0,8],[0,2],[0,0],[0,1]],"stock":["M","R","B","M","R","M","M","M","G","M","M","G","B","G","M","B","R","R"],"sol":[[1,5,"R"],[3,5,"B"],[4,5,"G"],[7,5,"M","\\"],[7,9,"M","\\"],[8,9,"M","/"],[2,8,"B"],[2,7,"M","/"],[3,7,"G"],[4,7,"M","/"],[6,1,"R"],[6,2,"M","\\"],[2,1,"M","\\"],[3,1,"R"],[4,1,"G"],[2,4,"R"],[7,4,"B"],[8,4,"M","\\"]]},{"name":"STARFALL","desc":"광선 5개 · 거울 9개 · 어둠의 벽 14칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":11,"sources":[[10,4,"N"],[9,0,"E"],[10,9,"N"],[0,1,"S"],[1,10,"W"]],"targets":[[7,3,7],[10,3,5],[8,0,6],[2,0,1],[1,7,3]],"walls":[[7,8],[5,10],[5,5],[0,2],[3,6],[1,0],[0,9],[1,4],[0,6],[2,3],[2,5],[0,5],[0,4],[7,6]],"stock":["G","M","G","R","M","M","G","B","M","B","R","M","M","M","B","M","M","R","R"],"sol":[[7,4,"G"],[5,4,"M","\\"],[5,3,"B"],[5,2,"M","/"],[6,2,"R"],[7,2,"M","\\"],[9,1,"R"],[9,2,"M","/"],[8,2,"M","/"],[8,3,"M","\\"],[9,3,"B"],[6,9,"G"],[4,9,"M","\\"],[4,0,"M","/"],[6,0,"B"],[1,1,"R"],[2,1,"M","/"],[1,9,"G"],[1,8,"R"]]},{"name":"HALL OF MIRRORS","desc":"광선 6개 · 거울 9개 · 어둠의 벽 14칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":11,"sources":[[0,9,"S"],[5,0,"E"],[0,5,"S"],[10,2,"N"],[0,8,"S"],[4,0,"E"]],"targets":[[0,10,3],[8,8,7],[2,4,4],[8,0,1],[3,8,5],[4,4,6]],"walls":[[9,6],[3,2],[8,4],[3,5],[9,1],[6,3],[6,5],[5,6],[0,2],[10,4],[2,1],[3,6],[0,1],[1,2]],"stock":["R","G","R","B","M","M","M","R","M","M","M","B","M","R","M","M","G","B","G","B"],"sol":[[8,9,"R"],[9,9,"M","/"],[9,8,"G"],[9,7,"M","/"],[10,7,"M","\\"],[10,10,"M","/"],[5,1,"M","\\"],[7,1,"M","\\"],[7,3,"G"],[7,4,"R"],[7,6,"B"],[7,8,"M","\\"],[1,5,"B"],[2,5,"M","/"],[8,2,"M","\\"],[8,1,"R"],[1,8,"B"],[2,8,"R"],[4,2,"B"],[4,3,"G"]]},{"name":"COSMIC WEB","desc":"광선 6개 · 거울 10개 · 어둠의 벽 14칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":11,"sources":[[0,4,"S"],[6,10,"W"],[0,8,"S"],[9,10,"W"],[0,2,"S"],[0,1,"S"]],"targets":[[0,5,1],[0,10,3],[0,9,5],[10,6,7],[8,2,6],[2,1,2]],"walls":[[0,0],[6,3],[2,3],[5,6],[7,8],[7,1],[10,7],[2,0],[5,0],[4,0],[8,0],[3,0],[6,0],[7,0]],"stock":["M","M","R","G","M","M","R","B","M","B","M","R","M","R","M","G","M","B","G","M","G"],"sol":[[9,4,"M","/"],[9,1,"M","/"],[10,1,"M","\\"],[10,5,"M","/"],[3,5,"R"],[6,8,"R"],[6,7,"M","\\"],[3,7,"M","/"],[3,9,"G"],[3,10,"M","/"],[1,8,"R"],[2,8,"M","\\"],[2,9,"M","/"],[1,9,"B"],[9,9,"B"],[9,8,"G"],[9,7,"R"],[9,6,"M","/"],[4,2,"G"],[5,2,"B"],[1,1,"G"]]},{"name":"SUPERNOVA","desc":"광선 6개 · 거울 10개 · 어둠의 벽 16칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":11,"sources":[[5,10,"W"],[10,6,"N"],[0,9,"S"],[0,6,"S"],[3,0,"E"],[0,4,"S"]],"targets":[[8,10,7],[0,2,6],[0,10,5],[1,5,2],[0,1,3],[4,4,6]],"walls":[[10,2],[3,3],[8,6],[4,8],[4,3],[0,7],[1,7],[0,5],[10,1],[10,8],[9,0],[10,10],[3,7],[8,0],[10,0],[9,9]],"stock":["B","M","R","B","M","M","R","M","G","R","M","G","G","G","G","B","B","M","M","M","M","M"],"sol":[[5,6,"R"],[5,3,"M","/"],[7,3,"M","\\"],[7,6,"G"],[7,8,"B"],[7,10,"M","\\"],[9,6,"M","\\"],[9,5,"G"],[9,2,"M","\\"],[2,2,"B"],[3,9,"M","\\"],[3,10,"M","/"],[2,10,"B"],[1,10,"R"],[1,6,"G"],[2,6,"M","/"],[2,5,"M","\\"],[3,1,"M","/"],[2,1,"G"],[1,1,"R"],[2,4,"G"],[3,4,"B"]]},{"name":"EVENT HORIZON","desc":"광선 6개 · 거울 11개 · 어둠의 벽 19칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":12,"sources":[[7,0,"E"],[5,11,"W"],[9,11,"W"],[3,11,"W"],[7,11,"W"],[0,7,"S"]],"targets":[[2,4,7],[0,11,4],[10,8,6],[1,10,2],[0,8,5],[8,11,3]],"walls":[[11,7],[3,6],[1,4],[6,10],[8,0],[11,4],[0,6],[0,4],[8,6],[11,8],[1,0],[2,0],[4,0],[3,0],[11,1],[11,11],[11,10],[11,9],[6,4]],"stock":["M","M","B","G","R","G","M","M","M","B","M","R","M","B","M","M","M","R","G","M","B","G"],"sol":[[7,1,"G"],[7,2,"M","/"],[6,2,"R"],[1,2,"B"],[0,2,"M","/"],[0,3,"M","\\"],[2,3,"M","\\"],[5,9,"M","\\"],[1,9,"B"],[0,9,"M","/"],[9,4,"B"],[9,3,"G"],[9,2,"M","/"],[10,2,"M","\\"],[3,10,"M","\\"],[2,10,"G"],[7,8,"M","\\"],[3,8,"R"],[2,8,"B"],[5,7,"G"],[8,7,"M","\\"],[8,9,"R"]]},{"name":"INFINITY LOOP","desc":"광선 6개 · 거울 11개 · 어둠의 벽 20칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":12,"sources":[[0,8,"S"],[0,1,"S"],[11,2,"N"],[11,9,"N"],[0,9,"S"],[2,0,"E"]],"targets":[[9,5,6],[0,4,2],[11,5,1],[11,11,4],[3,11,7],[6,5,3]],"walls":[[8,5],[4,6],[6,3],[2,11],[3,3],[0,5],[4,4],[4,7],[3,1],[7,9],[0,6],[1,11],[5,2],[4,2],[1,6],[4,0],[8,9],[10,7],[5,11],[5,0]],"stock":["M","M","R","B","R","M","M","G","M","G","M","M","G","M","M","M","M","B","B","G","R"],"sol":[[7,8,"M","/"],[7,4,"B"],[7,2,"G"],[7,0,"M","/"],[9,0,"M","\\"],[1,1,"M","\\"],[1,3,"G"],[1,4,"M","/"],[10,2,"M","/"],[10,4,"R"],[10,5,"M","\\"],[10,9,"M","/"],[10,10,"B"],[10,11,"M","\\"],[1,9,"R"],[2,9,"B"],[3,9,"M","\\"],[3,10,"G"],[2,2,"R"],[2,4,"G"],[2,5,"M","\\"]]},{"name":"LUMEN","desc":"광선 6개 · 거울 12개 · 어둠의 벽 20칸 — 모든 블록을 사용해 각 도착점에 알맞은 색의 빛을 보내세요.","size":12,"sources":[[11,2,"N"],[9,11,"W"],[10,11,"W"],[0,5,"S"],[0,4,"S"],[11,3,"N"]],"targets":[[11,0,4],[1,10,7],[11,8,2],[4,6,5],[3,4,3],[0,3,6]],"walls":[[6,6],[0,6],[2,8],[4,1],[4,5],[6,7],[0,10],[5,8],[8,6],[8,8],[4,10],[5,9],[7,9],[2,11],[6,11],[3,11],[7,10],[5,10],[6,8],[7,7]],"stock":["B","M","M","B","G","M","R","M","M","M","G","G","M","M","B","R","B","G","M","M","M","M","R"],"sol":[[3,2,"M","\\"],[3,1,"M","\\"],[0,1,"M","\\"],[0,0,"M","/"],[1,0,"B"],[9,10,"B"],[9,4,"M","\\"],[5,4,"M","/"],[5,7,"M","/"],[1,7,"M","/"],[1,8,"R"],[1,9,"G"],[10,9,"G"],[10,6,"M","/"],[11,6,"M","\\"],[1,5,"M","\\"],[1,6,"M","\\"],[2,6,"R"],[3,6,"B"],[1,4,"R"],[2,4,"G"],[9,3,"G"],[3,3,"B"]]}];
//ENGINE_START
const COLORS={R:1,G:2,B:4};
const DIR={E:[0,1],S:[1,0],W:[0,-1],N:[-1,0]};
const KEY=(r,c)=>r+","+c;
let stageIndex=0,placed={},selected=null,gameState="start",traces=[],collided=false,wallSet=new Set();
function current(){return STAGES[stageIndex];}
function reflect(mirror,dir){
 return mirror==="/" ? ({E:"N",N:"E",W:"S",S:"W"}[dir]) : ({E:"S",S:"E",W:"N",N:"W"}[dir]);
}
function traceOne(source){
 const N=current().size;
 let [r,c,dir]=source,mask=0,segments=[],visited=new Set(),hit=null;
 for(let step=0;step<N*N*4+10;step++){
  const vk=r+","+c+":"+dir;
  if(visited.has(vk))break;
  visited.add(vk);
  const block=placed[KEY(r,c)];
  if(block&&block.type!=="M")mask|=COLORS[block.type];
  let nextDir=dir;
  if(block&&block.type==="M")nextDir=reflect(block.value,dir);
  const [dr,dc]=DIR[nextDir],nr=r+dr,nc=c+dc;
  if(nr<0||nr>=N||nc<0||nc>=N||wallSet.has(KEY(nr,nc))){segments.push({r1:r,c1:c,r2:nr,c2:nc,mask,half:true});break;}
  segments.push({r1:r,c1:c,r2:nr,c2:nc,mask,half:false});
  r=nr;c=nc;dir=nextDir;
  const target=current().targets.find(t=>t[0]===r&&t[1]===c);
  if(target){hit={r,c,color:mask,targetColor:target[2]};break;}
 }
 return {segments,hit};
}
function calculate(){
 const all=current().sources.map(traceOne);
 collided=false;
 const sets=all.map(ray=>{const s=new Set();ray.segments.forEach(g=>{s.add(KEY(g.r1,g.c1));if(!g.half)s.add(KEY(g.r2,g.c2));});return s;});
 for(let i=0;i<sets.length&&!collided;i++)for(let j=i+1;j<sets.length&&!collided;j++){
  for(const k of sets[i])if(sets[j].has(k)){collided=true;break;}
 }
 traces=all;
 const ok=current().targets.map(t=>all.some(ray=>ray.hit&&ray.hit.r===t[0]&&ray.hit.c===t[1]&&ray.hit.color===t[2]));
 const reached=ok.every(Boolean);
 const allUsed=current().stock.length===Object.keys(placed).length;
 return {reached,allUsed,ok,won:reached&&allUsed&&!collided};
}
//ENGINE_END

// ==================== 진행도 저장 ====================
let cleared=0;
try{cleared=Math.min(STAGES.length,+localStorage.getItem("lumen_cleared")||0);}catch(e){}
function saveProgress(){try{localStorage.setItem("lumen_cleared",String(cleared));}catch(e){}}

// ==================== 색 유틸 ====================
function parseHex(h){return [1,3,5].map(i=>parseInt(h.substr(i,2),16));}
function toHex(a){return "#"+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");}
function darken(h,f){return toHex(parseHex(h).map(v=>v*f));}
function lighten(h,t){return toHex(parseHex(h).map(v=>v+(255-v)*t));}

// ==================== 반짝이는 배경 / 파티클 ====================
const bg=$("bg"),bctx=bg.getContext("2d"),fx=$("fx"),fctx=fx.getContext("2d");
const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
let W=0,H=0,stars=[],motes=[],parts=[],shoot=null,tPrev=0,lastTrail=0;
const PAL=["#65eaff","#ff6eb5","#ffd778","#4dffb0","#c9a0ff","#ffffff"];
function resize(){
 const dpr=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;
 [bg,fx].forEach(cv=>{cv.width=W*dpr;cv.height=H*dpr;});
 bctx.setTransform(dpr,0,0,dpr,0,0);fctx.setTransform(dpr,0,0,dpr,0,0);
 motes=[];const mn=reduce?0:Math.round(W*H/24000);
 for(let i=0;i<mn;i++)motes.push({x:Math.random()*W,y:Math.random()*H,vy:-(6+Math.random()*16),r:.8+Math.random()*1.8,p:Math.random()*6.28,f:.6+Math.random()*1.4,c:Math.random()<.6?"#ffe9a8":"#bfe9ff"});
 const n=Math.round(W*H/(reduce?30000:9000));stars=[];
 for(let i=0;i<n;i++)stars.push({x:Math.random()*W,y:Math.random()*H,s:Math.random()*1.6+.4,p:Math.random()*6.28,v:Math.random()*2+.6,c:PAL[Math.floor(Math.random()*PAL.length)]});
}
function star4(ctx,x,y,s){ctx.beginPath();ctx.moveTo(x,y-s);ctx.quadraticCurveTo(x,y,x+s,y);ctx.quadraticCurveTo(x,y,x,y+s);ctx.quadraticCurveTo(x,y,x-s,y);ctx.quadraticCurveTo(x,y,x,y-s);ctx.fill();}
function spawn(x,y,color,n,speed,grav,life){
 for(let i=0;i<n&&parts.length<700;i++){
  const a=Math.random()*6.283,v=speed*(.25+Math.random());
  parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:grav||0,life:0,max:(life||1)*(.6+Math.random()*.7),s:3+Math.random()*6,c:Array.isArray(color)?color[Math.floor(Math.random()*color.length)]:color});
 }
}
function burstCell(key,color,n){
 const el=document.querySelector('[data-pos="'+key+'"]');if(!el)return;
 const b=el.getBoundingClientRect();
 spawn(b.left+b.width/2,b.top+b.height/2,color,n||18,170,70,.9);
}
function celebrate(){
 for(let i=0;i<10;i++)setTimeout(()=>spawn(W*(.12+Math.random()*.76),H*(.15+Math.random()*.35),[PAL[i%PAL.length],"#fff"],46,300,90,1.5),i*140);
}
function loop(t){
 const dt=Math.min(.05,(t-tPrev)/1000||.016);tPrev=t;
 bctx.clearRect(0,0,W,H);bctx.globalCompositeOperation="lighter";
 for(const s of stars){
  const a=.2+.8*(.5+.5*Math.sin(t/1000*s.v+s.p));bctx.globalAlpha=a;bctx.fillStyle=s.c;
  if(s.s>1.5)star4(bctx,s.x,s.y,s.s*3.4);else{bctx.beginPath();bctx.arc(s.x,s.y,s.s*.7,0,6.283);bctx.fill();}
 }
 for(const m of motes){
  m.y+=m.vy*dt;m.x+=Math.sin(t/1000*.6+m.p)*.2;
  if(m.y<-20){m.y=H+20;m.x=Math.random()*W;}
  const a=.35+.65*(.5+.5*Math.sin(t/1000*m.f+m.p));bctx.fillStyle=m.c;
  bctx.globalAlpha=a*.13;bctx.beginPath();bctx.arc(m.x,m.y,m.r*5,0,6.283);bctx.fill();
  bctx.globalAlpha=a;bctx.beginPath();bctx.arc(m.x,m.y,m.r,0,6.283);bctx.fill();
 }
 if(!reduce){
  if(!shoot&&Math.random()<dt/5)shoot={x:Math.random()*W*.8,y:Math.random()*H*.4,vx:700+Math.random()*300,vy:300+Math.random()*200,l:0};
  if(shoot){
   shoot.l+=dt;shoot.x+=shoot.vx*dt;shoot.y+=shoot.vy*dt;
   const g=bctx.createLinearGradient(shoot.x,shoot.y,shoot.x-shoot.vx*.12,shoot.y-shoot.vy*.12);
   g.addColorStop(0,"#fff");g.addColorStop(1,"#fff0");
   bctx.globalAlpha=Math.max(0,1-shoot.l/.9);bctx.strokeStyle=g;bctx.lineWidth=2;bctx.beginPath();bctx.moveTo(shoot.x,shoot.y);bctx.lineTo(shoot.x-shoot.vx*.12,shoot.y-shoot.vy*.12);bctx.stroke();
   if(shoot.l>.9)shoot=null;
  }
 }
 bctx.globalAlpha=1;
 fctx.clearRect(0,0,W,H);fctx.globalCompositeOperation="lighter";
 for(let i=parts.length-1;i>=0;i--){
  const p=parts[i];p.life+=dt;
  if(p.life>=p.max){parts.splice(i,1);continue;}
  p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.985;
  const k=1-p.life/p.max;fctx.globalAlpha=k;fctx.fillStyle=p.c;star4(fctx,p.x,p.y,p.s*(.4+k));
 }
 fctx.globalAlpha=1;
 requestAnimationFrame(loop);
}
window.addEventListener("resize",resize);
window.addEventListener("pointermove",e=>{
 const now=performance.now();if(reduce||now-lastTrail<45)return;lastTrail=now;
 spawn(e.clientX,e.clientY,PAL[Math.floor(Math.random()*PAL.length)],1,40,30,.6);
});
resize();requestAnimationFrame(loop);


// ==================== 사운드 (WebAudio 합성 · 달빛/별빛 테마) ====================
// 외부 음원 없이 브라우저에서 직접 합성합니다. 배경음악은 몽환적인 패드와 종소리(벨),
// 효과음은 모두 "별빛 종소리 + 반짝이는 가루" 음색으로 통일했습니다.
const SND={ctx:null,music:true,sfx:true,timer:null,next:0,ai:4,ci:0};
try{SND.music=localStorage.getItem("lumen_music")!=="0";SND.sfx=localStorage.getItem("lumen_sfx")!=="0";}catch(e){}
const mtof=m=>440*Math.pow(2,(m-69)/12);
const CHLEN=8,MUSIC_LV=.8;
const CHORDS=[
 {bass:38,pad:[50,54,57,61,64],arp:[62,64,66,69,71,73,74,76,78,81]},
 {bass:35,pad:[47,54,57,61,64],arp:[62,64,66,69,71,73,74,76,78,81]},
 {bass:43,pad:[55,59,62,66,69],arp:[62,64,66,67,69,71,74,76,78,79,83]},
 {bass:45,pad:[52,57,61,64,69],arp:[61,64,66,69,71,73,76,78,81,85]}
];
function makeIR(ctx,sec,decay){
 const len=Math.floor(ctx.sampleRate*sec),buf=ctx.createBuffer(2,len,ctx.sampleRate);
 for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);let y=0;for(let i=0;i<len;i++){const x=(Math.random()*2-1)*Math.pow(1-i/len,decay);y+=(x-y)*.35;d[i]=y;}}
 return buf;
}
function sndInit(){
 if(SND.ctx){if(SND.ctx.state==="suspended")SND.ctx.resume();return;}
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 const ctx=SND.ctx=new AC();
 const master=ctx.createGain();master.gain.value=.9;
 const comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=3;
 master.connect(comp);comp.connect(ctx.destination);
 SND.musicBus=ctx.createGain();SND.musicBus.gain.value=SND.music?MUSIC_LV:0;SND.musicBus.connect(master);
 SND.sfxBus=ctx.createGain();SND.sfxBus.gain.value=SND.sfx?1:0;SND.sfxBus.connect(master);
 // 리버브(달빛 동굴 같은 긴 잔향)
 const conv=ctx.createConvolver();conv.buffer=makeIR(ctx,3.4,2.6);
 const rlp=ctx.createBiquadFilter();rlp.type="lowpass";rlp.frequency.value=5200;
 const rg=ctx.createGain();rg.gain.value=.9;conv.connect(rlp);rlp.connect(rg);rg.connect(master);
 SND.rev=ctx.createGain();SND.rev.connect(conv);
 const mrev=ctx.createGain();mrev.gain.value=.55;SND.musicBus.connect(mrev);mrev.connect(SND.rev);
 const srev=ctx.createGain();srev.gain.value=.4;SND.sfxBus.connect(srev);srev.connect(SND.rev);
 // 에코(아르페지오 종소리용)
 SND.arpBus=ctx.createGain();SND.arpBus.connect(SND.musicBus);
 const echoIn=ctx.createGain();echoIn.gain.value=.55;SND.arpBus.connect(echoIn);
 const dl=ctx.createDelay(1.5);dl.delayTime.value=.46;
 const fb=ctx.createGain();fb.gain.value=.42;
 const dlp=ctx.createBiquadFilter();dlp.type="lowpass";dlp.frequency.value=3200;
 echoIn.connect(dl);dl.connect(dlp);dlp.connect(fb);fb.connect(dl);dlp.connect(SND.musicBus);
 // 반짝임용 노이즈
 const nb=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.5),ctx.sampleRate),nd=nb.getChannelData(0);
 for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;SND.noise=nb;
 if(SND.music)musicStart();
}
function bellNote(f,t,d,v,bus,pan){
 const c=SND.ctx;if(!c)return;
 const out=c.createGain();out.gain.value=1;
 let node=out;
 if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan===undefined?0:pan;out.connect(p);node=p;}
 node.connect(bus);
 [[1,1,1],[2.76,.25,.5],[5.4,.08,.25]].forEach(([r,g,dc])=>{
  const o=c.createOscillator(),eg=c.createGain();o.type="sine";o.frequency.value=f*r;
  eg.gain.setValueAtTime(.0001,t);eg.gain.linearRampToValueAtTime(v*g,t+.006);eg.gain.exponentialRampToValueAtTime(.0001,t+d*dc);
  o.connect(eg);eg.connect(out);o.start(t);o.stop(t+d*dc+.05);
 });
}
function sparkle(t,v,bus){
 const c=SND.ctx;if(!c||!SND.noise)return;
 const s=c.createBufferSource();s.buffer=SND.noise;
 const hp=c.createBiquadFilter();hp.type="highpass";hp.frequency.value=6500;
 const bp=c.createBiquadFilter();bp.type="bandpass";bp.frequency.value=8000+Math.random()*4000;bp.Q.value=1.5;
 const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.1);
 s.connect(hp);hp.connect(bp);bp.connect(g);g.connect(bus);s.start(t,Math.random()*.3,.14);
}
function sweep(t,f0,f1,d,v,bus){
 const c=SND.ctx;if(!c)return;
 [[ "sine",1],["triangle",2]].forEach(([type,m],i)=>{
  const o=c.createOscillator(),g=c.createGain();o.type=type;
  o.frequency.setValueAtTime(f0*m,t);o.frequency.exponentialRampToValueAtTime(f1*m,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v/(i+1),t+d*.5);g.gain.exponentialRampToValueAtTime(.0001,t+d+.12);
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.2);
 });
}
function padNote(f,t,d,v){
 const c=SND.ctx;
 const g=c.createGain(),lp=c.createBiquadFilter();lp.type="lowpass";lp.Q.value=.4;
 lp.frequency.setValueAtTime(500,t);lp.frequency.linearRampToValueAtTime(1500,t+d*.45);lp.frequency.linearRampToValueAtTime(600,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+2.4);g.gain.linearRampToValueAtTime(v,t+d-3);g.gain.linearRampToValueAtTime(0,t+d);
 [["triangle",f,-6,1],["sine",f,5,1],["sine",f*2,0,.35]].forEach(([type,fr,det,gm])=>{
  const o=c.createOscillator(),og=c.createGain();o.type=type;o.frequency.value=fr;o.detune.value=det;og.gain.value=gm;
  o.connect(og);og.connect(lp);o.start(t);o.stop(t+d+.1);
 });
 lp.connect(g);g.connect(SND.musicBus);
}
function bassNote(f,t,d,v){
 const c=SND.ctx,o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.value=f;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+1.5);g.gain.linearRampToValueAtTime(v,t+d-2);g.gain.linearRampToValueAtTime(0,t+d);
 o.connect(g);g.connect(SND.musicBus);o.start(t);o.stop(t+d+.1);
}
function scheduleChord(t,i){
 const ch=CHORDS[i%CHORDS.length];
 ch.pad.forEach((m,k)=>padNote(mtof(m),t+k*.12,CHLEN+3,.028));
 bassNote(mtof(ch.bass),t,CHLEN+1.5,.09);
 // 별빛 아르페지오: 스테이지가 깊어질수록 조금씩 촘촘해집니다.
 const dens=Math.min(14,6+Math.floor(stageIndex/3));
 for(let n=0;n<dens;n++){
  SND.ai=Math.max(0,Math.min(ch.arp.length-1,SND.ai+[-2,-1,-1,1,1,2][Math.floor(Math.random()*6)]));
  bellNote(mtof(ch.arp[SND.ai]),t+(n/dens)*CHLEN+Math.random()*.4,2.6,.045+.03*Math.random(),SND.arpBus,Math.random()*1.4-.7);
 }
 if(Math.random()<.55)bellNote(mtof(ch.arp[ch.arp.length-1]+12),t+Math.random()*CHLEN,2.2,.022,SND.arpBus,Math.random()*1.4-.7);
}
function musicTick(){
 const c=SND.ctx;if(!c)return;
 while(SND.next<c.currentTime+2.5){scheduleChord(SND.next,SND.ci++);SND.next+=CHLEN;}
}
function musicStart(){
 const c=SND.ctx;if(!c||SND.timer)return;
 SND.next=c.currentTime+.2;SND.musicBus.gain.setTargetAtTime(MUSIC_LV,c.currentTime,.6);
 SND.timer=setInterval(musicTick,300);musicTick();
}
function musicStop(){
 const c=SND.ctx;if(SND.timer){clearInterval(SND.timer);SND.timer=null;}
 if(c)SND.musicBus.gain.setTargetAtTime(0,c.currentTime,.25);
}
// 효과음: 모두 별빛 종소리 + 반짝이는 가루
const SFX={
 ui(t,B){bellNote(1568,t,.4,.05,B);},
 select(t,B){bellNote(1318.5,t,.5,.07,B);},
 place(t,B){bellNote(987.8,t,.6,.08,B);bellNote(1480,t+.07,.9,.08,B);sparkle(t+.07,.05,B);},
 rotate(t,B,a){const f=a==="/"?1174.7:1568;bellNote(f,t,.5,.07,B);bellNote(f*1.335,t+.06,.6,.06,B);},
 remove(t,B){bellNote(1318.5,t,.4,.06,B);bellNote(880,t+.08,.6,.06,B);},
 target(t,B,n){const sc=[1046.5,1318.5,1568,2093,2637],s=(n||0)%2;bellNote(sc[s],t,.7,.08,B);bellNote(sc[s+1],t+.08,.7,.08,B);bellNote(sc[s+2],t+.16,1.2,.09,B);sparkle(t+.16,.06,B);},
 collide(t,B){bellNote(277.2,t,1.1,.1,B);bellNote(293.7,t+.01,1.1,.1,B);bellNote(138.6,t,1.4,.1,B);},
 hint(t,B){sweep(t,500,2600,.55,.05,B);bellNote(2093,t+.5,1,.08,B);bellNote(3136,t+.6,1.4,.06,B);sparkle(t+.5,.07,B);sparkle(t+.68,.05,B);},
 start(t,B){sweep(t,400,1600,.45,.04,B);bellNote(1174.7,t+.35,1,.06,B);},
 win(t,B){[587.3,740,880,1174.7,1480,1760,2349,2960].forEach((f,i)=>{bellNote(f,t+i*.11,1.8,.08,B);sparkle(t+i*.11,.04,B);});[293.7,440,587.3].forEach(f=>bellNote(f,t+.9,3,.06,B));}
};
function sfx(name,arg){
 if(!SND.ctx||!SND.sfx||!SFX[name])return;
 try{SFX[name](SND.ctx.currentTime+.005,SND.sfxBus,arg);}catch(e){}
}
function updateSndUI(){
 $("musicBtn").classList.toggle("off",!SND.music);$("musicBtn").textContent=SND.music?"☾ 음악 ON":"☾ 음악 OFF";
 $("sfxBtn").classList.toggle("off",!SND.sfx);$("sfxBtn").textContent=SND.sfx?"✦ 효과음 ON":"✦ 효과음 OFF";
}
function saveSnd(){try{localStorage.setItem("lumen_music",SND.music?"1":"0");localStorage.setItem("lumen_sfx",SND.sfx?"1":"0");}catch(e){}}
$("musicBtn").addEventListener("click",()=>{SND.music=!SND.music;saveSnd();sndInit();if(SND.ctx){if(SND.music)musicStart();else musicStop();}updateSndUI();});
$("sfxBtn").addEventListener("click",()=>{SND.sfx=!SND.sfx;saveSnd();sndInit();if(SND.ctx)SND.sfxBus.gain.value=SND.sfx?1:0;updateSndUI();sfx("ui");});
["pointerdown","keydown"].forEach(ev=>window.addEventListener(ev,sndInit,{passive:true}));
document.addEventListener("visibilitychange",()=>{if(!SND.ctx)return;if(document.hidden)SND.ctx.suspend();else SND.ctx.resume();});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button");if(b&&!["musicBtn","sfxBtn","hintBtn"].includes(b.id))sfx("ui");});
updateSndUI();

// ==================== 화면 상태 관리 ====================
// start: 시작 화면, playing: 퍼즐 진행, checking: 클리어 연출, over: 스테이지 종료 화면
function setState(next){
 gameState=next;$("startScreen").hidden=next!=="start";$("endScreen").hidden=next!=="over";
 if(next==="start")buildStart();
}
function buildStart(){
 const box=$("levels");box.innerHTML="";
 STAGES.forEach((s,i)=>{
  const b=document.createElement("button");b.className="lv"+(i<cleared?" done":"")+(i===Math.min(cleared,STAGES.length-1)?" cur":"");
  b.textContent=i+1;b.disabled=i>cleared;b.title=s.name;
  b.addEventListener("click",()=>startGame(i));box.appendChild(b);
 });
 $("startBtn").textContent=cleared===0?"게임 시작":cleared>=STAGES.length?"처음부터 다시":"이어하기 (STAGE "+(cleared+1)+")";
}
function startGame(i){stageIndex=i;setState("playing");loadStage();sfx("start");}
function restartStage(){placed={};selected=null;prevOk=[];prevCollided=false;setState("playing");render();}
function finishStage(){
 cleared=Math.max(cleared,stageIndex+1);saveProgress();
 const last=stageIndex===STAGES.length-1;
 setState("over");
 $("againBtn").textContent=last?"처음부터 다시":"다음 스테이지";
 $("endTitle").textContent=last?"ALL CLEAR":"STAGE CLEAR";
 $("endText").textContent=last?"30개의 어둠을 모두 밝혀 달빛이 돌아왔습니다. 당신은 진정한 빛의 설계자예요!":"STAGE "+(stageIndex+1)+" · "+current().name+" — 빛이 어둠을 몰아냈습니다. 다음 단계로 향하세요.";
 celebrate();
}
function loadStage(){
 placed={};selected=null;prevOk=[];hintsLeft=MAX_HINTS;hints=[];hintText="";prevCollided=false;
 const cur=current();
 wallSet=new Set((cur.walls||[]).map(w=>KEY(w[0],w[1])));
 $("stageLabel").textContent="STAGE "+String(stageIndex+1).padStart(2,"0")+" / "+STAGES.length;
 const st=1+Math.floor(stageIndex/6);$("diffLabel").textContent="★".repeat(st)+"☆".repeat(5-st);
 $("gridLabel").textContent=cur.size+" × "+cur.size+" GRID";
 $("stageName").textContent=cur.name;$("mission").textContent=cur.desc;
 render();
}

// ==================== 블록 배치 ====================
let lastPlaced=null,prevOk=[],prevCollided=false,hintsLeft=3,hints=[],hintText="";
const MAX_HINTS=3;
function hintOk(h){const b=placed[KEY(h[0],h[1])];return !!b&&b.type===h[2]&&(h[2]!=="M"||b.value===h[3]);}
function useHint(){
 if(locked()||hintsLeft<=0)return;
 const sol=current().sol||[],hinted=new Set(hints.map(h=>KEY(h[0],h[1])));
 const cand=sol.filter(h=>!hintOk(h)&&!hinted.has(KEY(h[0],h[1])));
 if(!cand.length){hintText="더 알려드릴 위치가 없어요. 이미 표시된 점선 칸과 놓은 블록의 종류·방향을 확인해 보세요. (힌트는 차감되지 않았어요)";render();return;}
 const h=cand[0];hints.push(h);hintsLeft--;sfx("hint");
 const nm=h[2]==="M"?"거울("+(h[3]==="/"?"╱":"╲")+")":({R:"빨강",G:"초록",B:"파랑"}[h[2]]+" 블록");
 const occupied=!!placed[KEY(h[0],h[1])];
 hintText="💡 "+(h[0]+1)+"행 "+(h[1]+1)+"열 → "+nm+(occupied?" (지금 놓인 블록과 달라요. 교체해 보세요)":" 놓기")+" · 점선으로 표시했어요";
 render();burstCell(KEY(h[0],h[1]),"#ffd778",26);
}
function locked(){return gameState!=="playing";}
function colorOf(b){return b.type==="M"?"#d8f6ff":GEM[b.type];}
function placeToken(index,key){
 const type=current().stock[index];
 if(type&&!placed[key]&&!Object.values(placed).some(v=>v.stockIndex===index)){
  placed[key]={type,value:type==="M"?"/":null,stockIndex:index};lastPlaced={key,color:colorOf(placed[key])};sfx("place");
 }
}
const starHTML='<svg viewBox="0 0 100 100">'
 +'<polygon class="sp" points="50,50 50,2 58,42" opacity=".95"/>'
 +'<polygon class="sp" points="50,50 58,42 98,50" opacity=".7"/>'
 +'<polygon class="sp" points="50,50 98,50 58,58" opacity=".5"/>'
 +'<polygon class="sp" points="50,50 58,58 50,98" opacity=".62"/>'
 +'<polygon class="sp" points="50,50 50,98 42,58" opacity=".42"/>'
 +'<polygon class="sp" points="50,50 42,58 2,50" opacity=".68"/>'
 +'<polygon class="sp" points="50,50 2,50 42,42" opacity=".88"/>'
 +'<polygon class="sp" points="50,50 42,42 50,2" opacity="1"/>'
 +'<polygon class="ring" points="50,2 58,42 98,50 58,58 50,98 42,58 2,50 42,42"/>'
 +'<polygon class="sh" points="50,38 54,46 62,50 54,54 50,62 46,54 38,50 46,46" fill="#fff" opacity=".9"/>'
 +'</svg>';
const gemHTML=t=>'<span class="gem g-'+t+'"><svg viewBox="0 0 100 100">'
 +'<polygon class="fl edge" points="50,50 42,42 50,2"/>'
 +'<polygon class="fc edge" points="50,50 50,2 58,42"/>'
 +'<polygon class="fl edge" points="50,50 58,42 98,50" style="opacity:.8"/>'
 +'<polygon class="fd edge" points="50,50 98,50 58,58"/>'
 +'<polygon class="fx edge" points="50,50 58,58 50,98"/>'
 +'<polygon class="fd edge" points="50,50 50,98 42,58"/>'
 +'<polygon class="fc edge" points="50,50 42,58 2,50"/>'
 +'<polygon class="fl edge" points="50,50 2,50 42,42" style="opacity:.9"/>'
 +'<g clip-path="url(#gemclip)"><polygon class="sw" points="0,0 18,0 40,100 22,100" fill="url(#gemsw)"/></g>'
 +'<polygon class="outline" points="50,2 58,42 98,50 58,58 50,98 42,58 2,50 42,42"/>'
 +'<path class="gl" d="M50 36l3 11 11 3-11 3-3 11-3-11-11-3 11-3z"/>'
 +'</svg></span>';
const mirrorHTML=v=>'<svg class="mirror" viewBox="0 0 100 100">'+(v==="/"?'<line x1="20" y1="80" x2="80" y2="20" stroke="#e8fbff" stroke-width="9" stroke-linecap="round"/><line x1="20" y1="80" x2="80" y2="20" stroke="#7df" stroke-width="3" stroke-linecap="round" opacity=".7"/>':'<line x1="20" y1="20" x2="80" y2="80" stroke="#e8fbff" stroke-width="9" stroke-linecap="round"/><line x1="20" y1="20" x2="80" y2="80" stroke="#7df" stroke-width="3" stroke-linecap="round" opacity=".7"/>')+'</svg>';

// ==================== 화면 그리기 ====================
function render(){
 const cur=current(),N=cur.size;
 const board=$("board");board.innerHTML="";
 board.style.setProperty("--n",N);board.style.gridTemplateColumns="repeat("+N+",1fr)";board.style.gridTemplateRows="repeat("+N+",1fr)";
 const result=calculate();
 const ROT={E:0,S:90,W:180,N:270};
 const lit={};
 traces.forEach(ray=>ray.segments.forEach(g=>{const hx=COLOR_HEX[g.mask]||"#fff";lit[KEY(g.r1,g.c1)]=hx;if(!g.half)lit[KEY(g.r2,g.c2)]=hx;}));
 for(let r=0;r<N;r++)for(let c=0;c<N;c++){
  const key=KEY(r,c);
  const cell=document.createElement("div");cell.className="cell";cell.dataset.pos=key;
  const src=cur.sources.find(s=>s[0]===r&&s[1]===c);
  const ti=cur.targets.findIndex(t=>t[0]===r&&t[1]===c),target=ti>=0?cur.targets[ti]:null;
  const wall=wallSet.has(key),block=placed[key];
  const free=!block&&!src&&!target&&!wall;
  if(wall)cell.classList.add("wall");
  if(src){cell.classList.add("source");cell.innerHTML='<span class="srcring"></span><span class="srcring b"></span><span class="srcdot"></span><i class="arrow" style="--rot:'+ROT[src[2]]+'deg"></i>';}
  if(target){
   const hex=COLOR_HEX[target[2]];cell.classList.add("target");if(target[2]===7||target[2]===3)cell.classList.add("light");
   if(result.ok[ti])cell.classList.add("ok");
   cell.style.setProperty("--tc",hex);cell.style.setProperty("--td",darken(hex,.5));
   cell.innerHTML='<span class="tstar">'+starHTML+'</span><span class="tlabel">'+COLOR_NAME[target[2]]+'</span>';cell.title="필요한 색: "+COLOR_NAME[target[2]];
  }
  if(block){
   cell.classList.add("has-block");
   cell.innerHTML=block.type==="M"?mirrorHTML(block.value):gemHTML(block.type);
   cell.title=block.type==="M"?"클릭: 회전 · 우클릭: 회수":"우클릭: 회수";
   cell.addEventListener("click",()=>{if(locked())return;if(block.type==="M"){block.value=block.value==="/"?"\\":"/";lastPlaced={key,color:"#d8f6ff"};sfx("rotate",block.value);render();}});
   cell.addEventListener("contextmenu",e=>{e.preventDefault();if(locked())return;delete placed[key];sfx("remove");render();});
   cell.draggable=true;cell.addEventListener("dragstart",e=>{e.dataTransfer.setData("move",key);});
  }
  if(free){cell.classList.add("pick");cell.addEventListener("click",()=>{if(locked())return;if(selected!==null){placeToken(selected,key);selected=null;render();}});}
  cell.addEventListener("dragover",e=>{e.preventDefault();cell.classList.add("dragover");});
  cell.addEventListener("dragleave",()=>cell.classList.remove("dragover"));
  cell.addEventListener("drop",e=>{
   e.preventDefault();cell.classList.remove("dragover");if(locked())return;
   const from=e.dataTransfer.getData("move"),token=e.dataTransfer.getData("token");
   if(from){if(free&&placed[from]){placed[key]=placed[from];delete placed[from];lastPlaced={key,color:colorOf(placed[key])};sfx("place");}}
   else if(token&&free){placeToken(Number(token),key);}
   selected=null;render();
  });
  if(lit[key]&&!src&&!target&&!wall)cell.insertAdjacentHTML("afterbegin",'<span class="litglow" style="--lit:'+lit[key]+'"></span>');
  const hsh=(r*31+c*17+stageIndex*7)%11;if(free&&hsh<4)cell.dataset.dust=["·","⋆","✧","˙"][hsh];
  const hi=hints.find(h=>h[0]===r&&h[1]===c);
  if(hi&&!hintOk(hi)){
   cell.classList.add("hinted");
   cell.insertAdjacentHTML("beforeend",block?'<span class="hbadge">💡</span>':'<span class="ghost">'+(hi[2]==="M"?mirrorHTML(hi[3]):gemHTML(hi[2]))+'</span>');
  }
  board.appendChild(cell);
 }
 // 빛줄기: 글로우 + 코어 + 흐르는 광채
 const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");
 svg.setAttribute("viewBox","0 0 "+N*100+" "+N*100);svg.setAttribute("class","beamsvg");
 svg.style.inset="6px";svg.style.width="calc(100% - 12px)";svg.style.height="calc(100% - 12px)";
 svg.innerHTML='<defs><filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
 const gGlow=document.createElementNS(NS,"g"),gCore=document.createElementNS(NS,"g"),gFlow=document.createElementNS(NS,"g");
 gGlow.setAttribute("filter","url(#glow)");
 function mk(seg,stroke,w,op,cls){
  const l=document.createElementNS(NS,"line");
  let x2=seg.c2,y2=seg.r2;if(seg.half){x2=(seg.c1+seg.c2)/2;y2=(seg.r1+seg.r2)/2;}
  l.setAttribute("x1",(seg.c1+.5)*100);l.setAttribute("y1",(seg.r1+.5)*100);l.setAttribute("x2",(x2+.5)*100);l.setAttribute("y2",(y2+.5)*100);
  l.setAttribute("stroke",stroke);l.setAttribute("stroke-width",w);l.setAttribute("stroke-linecap","round");l.setAttribute("opacity",op);
  if(cls){l.setAttribute("class",cls);l.setAttribute("stroke-dasharray","8 42");}
  return l;
 }
 traces.forEach(ray=>ray.segments.forEach(seg=>{
  const hex=COLOR_HEX[seg.mask]||"#fff";
  gGlow.appendChild(mk(seg,hex,18,.55));
  gCore.appendChild(mk(seg,lighten(hex,.55),6,1));
  gFlow.appendChild(mk(seg,"#ffffff",3,.9,"flow"));
 }));
 svg.appendChild(gGlow);svg.appendChild(gCore);svg.appendChild(gFlow);
 board.appendChild(svg);

 // 보관함
 const inventory=$("inventory");inventory.innerHTML="";
 cur.stock.forEach((type,index)=>{
  const used=Object.values(placed).some(v=>v.stockIndex===index);
  const token=document.createElement("div");token.className="token"+(used?" used":"")+(selected===index?" selected":"");token.draggable=!used;
  token.innerHTML=(type==="M"?mirrorHTML("/"):gemHTML(type))+'<small>'+(type==="M"?"거울":({R:"RED",G:"GREEN",B:"BLUE"}[type]))+'</small>';
  token.addEventListener("click",()=>{if(locked()||used)return;selected=selected===index?null:index;if(selected===index)sfx("select");render();});
  token.addEventListener("dragstart",e=>{if(!used){e.dataTransfer.setData("token",String(index));sfx("select");}});
  inventory.appendChild(token);
 });
 $("targetLegend").innerHTML=cur.targets.map((t,i)=>'<span style="display:inline-flex;align-items:center;gap:5px;font-size:12px;color:#eaf4ff"><i style="width:12px;height:12px;border-radius:50%;background:'+COLOR_HEX[t[2]]+';box-shadow:0 0 8px '+COLOR_HEX[t[2]]+'"></i>'+COLOR_NAME[t[2]]+(result.ok[i]?" ✓":"")+'</span>').join("");
 $("hintText").textContent=hintText;
 $("hintBtn").textContent="💡 힌트 ("+hintsLeft+"/"+MAX_HINTS+")";$("hintBtn").disabled=hintsLeft<=0||gameState!=="playing";
 $("placedCount").textContent=Object.keys(placed).length+" / "+cur.stock.length;
 $("targetCount").textContent=result.ok.filter(Boolean).length+" / "+cur.targets.length+(result.reached?" ✓":"");
 $("collisionStatus").textContent=collided?"충돌 감지":"없음";
 $("message").textContent=collided?"빛이 서로 충돌했습니다. 경로를 다시 조정하세요.":result.won?"모든 조건을 만족했습니다!":result.reached&&!result.allUsed?"빛은 모두 도착했어요! 남은 블록도 모두 배치하세요.":"모든 블록을 사용하고 각 빛을 알맞은 색의 도착점으로 보내세요.";

 // 반짝임 효과
 if(lastPlaced){burstCell(lastPlaced.key,lastPlaced.color,14);lastPlaced=null;}
 let newOk=0;
 result.ok.forEach((v,i)=>{if(v&&!prevOk[i]){newOk++;const t=cur.targets[i];burstCell(KEY(t[0],t[1]),COLOR_HEX[t[2]],26);}});
 if(newOk&&!result.won)sfx("target",result.ok.filter(Boolean).length);
 if(collided&&!prevCollided)sfx("collide");prevCollided=collided;
 prevOk=result.ok.slice();
 if(result.won&&gameState==="playing"){
  gameState="checking";sfx("win");
  cur.targets.forEach(t=>burstCell(KEY(t[0],t[1]),[COLOR_HEX[t[2]],"#fff"],44));
  setTimeout(()=>{if(gameState==="checking")finishStage();},1100);
 }
}

// ==================== 버튼과 키보드 입력 ====================
$("startBtn").addEventListener("click",()=>startGame(cleared>=STAGES.length?0:cleared));
$("againBtn").addEventListener("click",()=>{if(stageIndex<STAGES.length-1)startGame(stageIndex+1);else startGame(0);});
$("resetBtn").addEventListener("click",restartStage);
$("hintBtn").addEventListener("click",useHint);
$("menuBtn").addEventListener("click",()=>{
      setState("start");
      const intro=document.getElementById("lumenIntro");
      const game=document.getElementById("app");
      if(intro && game){
        game.classList.add("lumen-game-hidden");
        intro.style.display="";
        window.scrollTo(0,0);
      }
    });
document.addEventListener("keydown",e=>{
 if(e.key.toLowerCase()==="r"&&(gameState==="over"||gameState==="playing"))restartStage();
 if(e.key==="Escape"&&gameState==="playing")setState("start");
});
// 보관함 영역에 놓으면 배치한 블록을 회수합니다.
const invPanel=$("invPanel");
invPanel.addEventListener("dragover",e=>e.preventDefault());
invPanel.addEventListener("drop",e=>{e.preventDefault();if(locked())return;const from=e.dataTransfer.getData("move");if(from){delete placed[from];sfx("remove");render();}});
loadStage();setState("start");
