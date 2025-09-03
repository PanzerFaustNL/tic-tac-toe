import Vue from "nativescript-vue";

new Vue({
  template: `
    <Page>
      <ActionBar title="Boter Kaas en Eieren" class="action-bar" />
      <StackLayout>
        
        <!-- Winnaar -->
        <Label v-if="winner" :text="'Winnaar: ' + winner" class="winner" />

        <!-- Beurt -->
        <Label v-else :text="'Beurt: ' + currentPlayer" class="turn" />

        <!-- Grid -->
        <GridLayout rows="auto, auto, auto" columns="auto, auto, auto" class="grid">
          <Label v-for="(cell, index) in board"
                 :key="index"
                 :row="Math.floor(index / 3)"
                 :col="index % 3"
                 :text="cell || ''"
                 class="cell"
                 @tap="makeMove(index)" />
        </GridLayout>

        <!-- Reset -->
        <Button text="Reset spel" @tap="resetGame" class="reset" />

      </StackLayout>
    </Page>
  `,
  data() {
    return {
      board: Array(9).fill(null),
      currentPlayer: "X",
      winner: null
    };
  },
  methods: {
    makeMove(index) {
      if (this.board[index] || this.winner) return;
      this.$set(this.board, index, this.currentPlayer);

      if (this.checkWinner()) {
        this.winner = this.currentPlayer;
      } else {
        this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
      }
    },
    checkWinner() {
      const wins = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
      ];
      return wins.some(([a, b, c]) =>
        this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]
      );
    },
    resetGame() {
      this.board = Array(9).fill(null);
      this.currentPlayer = "X";
      this.winner = null;
    }
  }
}).$start();

