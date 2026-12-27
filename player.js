//プレイヤーclass
export class Player {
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