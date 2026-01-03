import { 
  world, 
  system, 
  Player,
  PlayerSpawnAfterEvent
} from "@minecraft/server";
import { ActionFormData, MessageFormData } from "@minecraft/server-ui";

// 型アサーション
interface ChatEvent {
  sender: Player;
  message: string;
  cancel?: boolean;
}

// プラグインの初期化
world.sendMessage("§a[Shop PVP] §7System initializing...");

// ワールド起動時のメッセージ
system.runTimeout(() => {
  world.sendMessage("§a[Shop PVP] §7System initialized!");
}, 20);

// プレイヤー参加時のイベント
world.afterEvents.playerSpawn.subscribe((event: PlayerSpawnAfterEvent) => {
  const player = event.player;
  
  // 初回スポーン時のみ
  if (event.initialSpawn) {
    player.sendMessage(`§e[Shop PVP] §7Welcome, §b${player.name}§7!`);
  }
});

// チャットコマンド処理
(world.beforeEvents as any).chatSend.subscribe((event: ChatEvent) => {
  const player = event.sender;
  const message = event.message;
  
  // !shop コマンド
  if (message.toLowerCase() === "!shop") {
    event.cancel = true;
    system.run(() => {
      showShopMenu(player);
    });
  }
  
  // !pvp コマンド
  if (message.toLowerCase() === "!pvp") {
    event.cancel = true;
    system.run(() => {
      showPvPMenu(player);
    });
  }
  
  // !help コマンド
  if (message.toLowerCase() === "!help") {
    event.cancel = true;
    player.sendMessage("§e=== Shop PVP Commands ===");
    player.sendMessage("§7!shop §f- Open shop menu");
    player.sendMessage("§7!pvp §f- Open PVP menu");
    player.sendMessage("§7!help §f- Show this help");
  }
});

// ショップメニューを表示
async function showShopMenu(player: Player): Promise<void> {
  const form = new ActionFormData()
    .title("§l§6Shop Menu")
    .body("§7Select a category:")
    .button("§lWeapons\n§7Swords, axes, and more", "textures/items/diamond_sword")
    .button("§lArmor\n§7Protection equipment", "textures/items/diamond_chestplate")
    .button("§lFood\n§7Restore your health", "textures/items/apple")
    .button("§lBlocks\n§7Building materials", "textures/blocks/stone")
    .button("§cClose");
  
  try {
    const response = await form.show(player);
    
    if (response.canceled) {
      return;
    }
    
    switch (response.selection) {
      case 0:
        player.sendMessage("§e[Shop] §7Weapons category - Coming soon!");
        break;
      case 1:
        player.sendMessage("§e[Shop] §7Armor category - Coming soon!");
        break;
      case 2:
        player.sendMessage("§e[Shop] §7Food category - Coming soon!");
        break;
      case 3:
        player.sendMessage("§e[Shop] §7Blocks category - Coming soon!");
        break;
      case 4:
        player.sendMessage("§7Shop closed.");
        break;
    }
  } catch (error) {
    player.sendMessage("§c[Shop] §7Error opening menu. Please try again.");
  }
}

// PVPメニューを表示
async function showPvPMenu(player: Player): Promise<void> {
  const form = new ActionFormData()
    .title("§l§cPVP Menu")
    .body("§7Manage your PVP settings:")
    .button("§lEnable PVP\n§7Allow players to attack you", "textures/items/diamond_sword")
    .button("§lDisable PVP\n§7Prevent players from attacking you", "textures/items/shield")
    .button("§lStats\n§7View your statistics", "textures/items/book_writable")
    .button("§cClose");
  
  try {
    const response = await form.show(player);
    
    if (response.canceled) {
      return;
    }
    
    switch (response.selection) {
      case 0:
        player.sendMessage("§c[PVP] §7PVP enabled!");
        break;
      case 1:
        player.sendMessage("§a[PVP] §7PVP disabled!");
        break;
      case 2:
        showStatsMenu(player);
        break;
      case 3:
        player.sendMessage("§7Menu closed.");
        break;
    }
  } catch (error) {
    player.sendMessage("§c[PVP] §7Error opening menu. Please try again.");
  }
}

// 統計メニューを表示
async function showStatsMenu(player: Player): Promise<void> {
  const form = new MessageFormData()
    .title("§l§bYour Statistics")
    .body(
      `§7Player: §f${player.name}\n\n` +
      `§7Kills: §a0\n` +
      `§7Deaths: §c0\n` +
      `§7K/D Ratio: §e0.00\n` +
      `§7Money: §6$0\n\n` +
      `§8Statistics will be tracked in future updates.`
    )
    .button1("§aOK")
    .button2("§cClose");
  
  try {
    await form.show(player);
  } catch (error) {
    player.sendMessage("§c[Stats] §7Error showing statistics.");
  }
}
