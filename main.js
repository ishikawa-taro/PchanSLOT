const reels = document.querySelectorAll(".reel"); //複数あるclass="reel"の要素を取得し変数"reels"に初期化
const coinText = document.querySelector("#coin"); //id="coin"の要素を取得し変数"spinButton"に初期化
const spinButton = document.querySelector("#spin"); //id="spin"の要素を取得し変数"spinButton"に初期化
const msg = document.querySelector("#message");//id="message"の要素を取得し変数"msg"に初期化
const pchan = document.querySelector("#Pchan");//id="pchan"の要素を取得し変数"pchan"に初期化

//プレイヤーclass
class Player {
    constructor(name,level,coin){
        this.name = name;
        this.level = level;
        this.coin = coin;
    }

    useCoin(){
        this.coin--;
    }

    showStatus(){console.log(`${this.name} Lv.${this.level} コイン：${this.coin}`)}
}

//インスタンスを作成
const player = new Player("たろう",1,100);

//表示するコインを更新
function showCoin(user){
    coinText.textContent = `🟡コイン：${user.coin}`;
}

showCoin(player)

//メッセージ文字列を受け取って画面に出力する関数
const showMessage = (text = "Hmm...") => msg.textContent = text;

//インデックスが全て同じ絵柄ならtrueを返す関数
function isAllSame(...nums){
    
    for(let i=1; i<nums.length; i++){
        if(nums[0] !== nums[i]){
            console.log(nums[0] + ":" + nums[1] + ":" + nums[2] + "false");
            return false;
        }
    }
    console.log(nums[0] + ":" + nums[1] + ":" + nums[2] + "true");
    return true;
}

//シンボルの組み合わせとコイン枚数が入ったオブジェクトをlogするための配列
const spinLogs=[];

//関数spin:回すボタンがクリックされたらreelのルーレットをわまして出目によっての挙動を実行する
function spin(){
    //コインがなかったら
    if(player.coin <= 0){
        showMessage ("コインがないよ…");
        return;
    }
//コインがあったら
    //プレイヤーのコインを減らす(オブジェクトplayerのuseCoinメソッドを呼び出す)
    player.useCoin();
    //画面の表示コインを更新する
    showCoin(player);
    
    const rsymbols = ["🍒", "🔔", "🕊️", "☘️", "💎"]; //出目の絵柄(シンボル)を持っている配列

    const indexs = [];
    
    for(let i=0; i<reels.length; i++){
        //Allqueryで取得した各reelに対しての出目の要素番号をランダムに取得する
        indexs[i] = Math.floor(Math.random() * rsymbols.length);
        //ランダムに取得した要素番号からrsymbolsの絵文字を各reelのテキストコンテツに表示する
        reels[i].textContent = rsymbols[indexs[i]];
    }


    // 3つそろったか？ → 変数どうしを比べるので if
    if (isAllSame(...indexs)) {
        // 何の絵柄でそろったか？ → 1つの値を決まった数と比べるので switch
        switch (indexs[0]) {
            case 0:
                pchan.setAttribute("src", "image/pchan_joy_lv1.gif");
                showMessage("Nice!🍒");
                break;
            case 1:
                pchan.setAttribute("src", "image/pchan_joy_lv2.gif");
                showMessage("Yay!🔔");
                break;
            case 2:
                pchan.setAttribute("src", "image/pchan_joy_lv3.gif");
                showMessage("Woohoo!🕊️");
                break;
            case 3:
                pchan.setAttribute("src", "image/pchan_joy_lv4.gif");
                showMessage("No way!☘️");
                break;
            case 4:
                pchan.setAttribute("src", "image/pchan_joy_lv5.gif");
                showMessage("Amazing!💎");
                break;
        }
    } else {
        pchan.setAttribute("src", "image/pchan_ochikomi.gif");
        showMessage();
    }

    const log = {indexs,coin:player.coin};
    spinLogs.push(log);//spinLogsの後ろに追加
    console.log(spinLogs);

    //プレイヤーの今の状態をコンソールに出力
    player.showStatus();
}

//回すボタンが"クリック"されたらspin関数を呼び出す。
spinButton.addEventListener ("click", spin);

//ぴーちゃんタッチ関数
function pchanTouch(){
    //画像をpchan_click.gifにする。gifがながれる
    pchan.setAttribute("src","image/pchan_click.gif");
    console.log("PTouch");
}

//ぴーちゃんの画像が"クリック"されたらpchanTouch関数を呼び出す。
pchan.addEventListener("click",pchanTouch);

