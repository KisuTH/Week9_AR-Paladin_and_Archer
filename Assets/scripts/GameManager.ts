@component
export class NewScript extends BaseScriptComponent {
    //Buttons
    @input paladinButton: InteractionComponent;
    @input archerButton: InteractionComponent;
    @input attackButton: InteractionComponent;

    //3D Objects
    @input paladinObj: SceneObject;
    @input archerObj: SceneObject;

    //Animation Player
    @input paladinAnim: AnimationPlayer;
    @input archerAnim: AnimationPlayer;

    //Audio Slots
    @input paladinAudio: AudioComponent;
    @input archerAudio: AudioComponent;
    @input attackAudio: AudioComponent;

    private isPaladinActive: boolean = true;

    onAwake() {
        this.paladinButton.onTap.add(() => this.switchPaladin());
        this.archerButton.onTap.add(() => this.switchArcher());
        this.attackButton.onTap.add(() => this.playAttack());
    }
    switchPaladin(){
        this.isPaladinActive =true;
        this.paladinObj.enabled = true;
        this.archerObj.enabled = false;
        this.paladinAnim.playClip("Paladin_Idle")
         this.paladinAudio.play(1);
        print("Paladin Active!")
    }
    switchArcher(){
        this.isPaladinActive = false;
        this.archerObj.enabled = true;
        this.paladinObj.enabled = false;
        this.archerAudio.play(1);
        this.archerAnim.playClip("Archer_Idle")
            print("Archer Active!")
    }
    playAttack(){
        if (this.isPaladinActive){
            this.paladinAnim.playClipAt("Paladin_Attack", 0);
            this.attackAudio.play(0);
           
        }
        else{
            this.archerAnim.playClipAt("Archer_Attack", 0)
            this.attackAudio.play(0);
        }
            print("Attack")
    }
}
