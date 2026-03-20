// Retro Game Coin - JavaScript

// Loading Screen
window.addEventListener('load', function() {
  const loader = document.getElementById('loader');
  const progress = document.getElementById('loadingProgress');
  
  let width = 0;
  const interval = setInterval(() => {
    if (width >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
      }, 500);
    } else {
      width += 2;
      progress.style.width = width + '%';
    }
  }, 30);
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });
});

// Copy Contract Address
const copyButtons = [
  document.getElementById('copy-ca'),
  document.getElementById('contractBox')
];

copyButtons.forEach(button => {
  if (button) {
    button.addEventListener('click', function() {
      const contractAddress = '0x000...000'; // Replace with actual contract
      navigator.clipboard.writeText(contractAddress);
      
      const originalText = this.textContent || this.innerHTML;
      
      if (this.id === 'copy-ca') {
        this.innerHTML = '<span>✓ COPIED!</span>';
        setTimeout(() => {
          this.innerHTML = '<span>📋 COPY CA</span>';
        }, 2000);
      } else {
        const hint = this.querySelector('.click-hint');
        if (hint) {
          hint.textContent = '[COPIED!]';
          setTimeout(() => {
            hint.textContent = '[CLICK TO COPY]';
          }, 2000);
        }
      }
    });
  }
});

// Stats Counter Animation
function animateCounter(element, target, duration = 2000) {
  if (!element) return;
  
  let current = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Replace these with real values from API
      const holdersEl = document.getElementById('holders');
      const marketcapEl = document.getElementById('marketcap');
      const liquidityEl = document.getElementById('liquidity');
      
      if (holdersEl) animateCounter(holdersEl, 1337);
      if (marketcapEl) {
        setTimeout(() => {
          marketcapEl.textContent = '$' + (888888).toLocaleString();
        }, 2000);
      }
      if (liquidityEl) {
        setTimeout(() => {
          liquidityEl.textContent = '$' + (444444).toLocaleString();
        }, 2000);
      }
      
      statsObserver.unobserve(entry.target);
    }
  });
});

const statsSection = document.getElementById('stats');
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Chart Toggle
const chartButtons = document.querySelectorAll('.chart-btn');
const chartFrame = document.getElementById('chartFrame');

const TOKEN_ADDRESS = 'YOUR_TOKEN_ADDRESS'; // Replace with actual token address

const chartUrls = {
  dexscreener: `https://dexscreener.com/solana/${TOKEN_ADDRESS}?embed=1&theme=dark&trades=0&info=0`,
  dextools: `https://www.dextools.io/widget-chart/en/solana/pe-light/${TOKEN_ADDRESS}?theme=dark&chartType=2&chartResolution=30&drawingToolbars=false`
};

chartButtons.forEach(button => {
  button.addEventListener('click', () => {
    chartButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    const chartType = button.getAttribute('data-chart');
    if (chartFrame) {
      chartFrame.src = chartUrls[chartType];
    }
  });
});

// Simple Pixel Runner Game
const startGameBtn = document.getElementById('startGame');
const canvas = document.getElementById('gameCanvas');
const gameScoreEl = document.getElementById('gameScore');

if (startGameBtn && canvas) {
  startGameBtn.addEventListener('click', () => {
    startGameBtn.style.display = 'none';
    canvas.style.display = 'block';
    gameScoreEl.style.display = 'block';
    startGame();
  });
}

function startGame() {
  const ctx = canvas.getContext('2d');
  
  // Game variables
  let score = 0;
  let gameOver = false;
  let animationId;
  let difficultyLevel = 1;
  
  // Player
  const player = {
    x: 50,
    y: canvas.height - 50,
    width: 30,
    height: 30,
    velocityY: 0,
    jumping: false
  };
  
  // Obstacles
  let obstacles = [];
  let obstacleTimer = 0;
  
  // Game constants
  const gravity = 0.6;
  const jumpPower = -12;
  const baseObstacleSpeed = 5;
  let obstacleSpeed = baseObstacleSpeed;
  let obstacleFrequency = 90; // Lower = more frequent
  
  // Controls
  let spacePressed = false;
  
  const keydownHandler = (e) => {
    if (e.code === 'Space') {
      e.preventDefault(); // Prevent page scroll
      if (!player.jumping && !gameOver) {
        player.velocityY = jumpPower;
        player.jumping = true;
        spacePressed = true;
      }
    }
  };
  
  const keyupHandler = (e) => {
    if (e.code === 'Space') {
      e.preventDefault(); // Prevent page scroll
      spacePressed = false;
    }
  };
  
  document.addEventListener('keydown', keydownHandler);
  document.addEventListener('keyup', keyupHandler);
  
  // Touch controls for mobile
  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (!player.jumping && !gameOver) {
      player.velocityY = jumpPower;
      player.jumping = true;
    }
  });
  
  // Create obstacle
  function createObstacle() {
    obstacles.push({
      x: canvas.width,
      y: canvas.height - 50,
      width: 30,
      height: 30
    });
  }
  
  // Update game
  function update() {
    if (gameOver) return;
    
    // Update difficulty based on score
    difficultyLevel = Math.floor(score / 100) + 1;
    obstacleSpeed = baseObstacleSpeed + (difficultyLevel - 1) * 1.5; // Speed increases by 1.5 every 100 points
    obstacleFrequency = Math.max(40, 90 - (difficultyLevel - 1) * 10); // Obstacles spawn faster, min 40 frames
    
    // Update player
    player.velocityY += gravity;
    player.y += player.velocityY;
    
    // Ground collision
    if (player.y >= canvas.height - 50) {
      player.y = canvas.height - 50;
      player.velocityY = 0;
      player.jumping = false;
    }
    
    // Create obstacles
    obstacleTimer++;
    if (obstacleTimer > obstacleFrequency) {
      createObstacle();
      obstacleTimer = 0;
    }
    
    // Update obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
      obstacles[i].x -= obstacleSpeed;
      
      // Remove off-screen obstacles
      if (obstacles[i].x + obstacles[i].width < 0) {
        obstacles.splice(i, 1);
        score += 10;
        gameScoreEl.textContent = score;
      }
      
      // Collision detection
      if (obstacles[i] &&
          player.x < obstacles[i].x + obstacles[i].width &&
          player.x + player.width > obstacles[i].x &&
          player.y < obstacles[i].y + obstacles[i].height &&
          player.y + player.height > obstacles[i].y) {
        gameOver = true;
        endGame();
      }
    }
  }
  
  // Draw game
  function draw() {
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw ground
    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 20);
    ctx.lineTo(canvas.width, canvas.height - 20);
    ctx.stroke();
    
    // Draw player (pixelated square)
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(player.x, player.y, player.width, player.height);
    ctx.strokeStyle = '#00cc00';
    ctx.lineWidth = 2;
    ctx.strokeRect(player.x, player.y, player.width, player.height);
    
    // Draw obstacles
    ctx.fillStyle = '#00ff00';
    obstacles.forEach(obs => {
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
      ctx.strokeStyle = '#00cc00';
      ctx.lineWidth = 2;
      ctx.strokeRect(obs.x, obs.y, obs.width, obs.height);
    });
    
    // Draw score on canvas
    ctx.fillStyle = '#00ff00';
    ctx.font = '20px "Courier New"';
    ctx.fillText('SCORE: ' + score, 10, 30);
    
    // Draw difficulty level
    ctx.fillText('LEVEL: ' + difficultyLevel, 10, 55);
    ctx.font = '14px "Courier New"';
    ctx.fillText('SPEED: ' + obstacleSpeed.toFixed(1), 10, 75);
  }
  
  // Game loop
  function gameLoop() {
    update();
    draw();
    
    if (!gameOver) {
      animationId = requestAnimationFrame(gameLoop);
    }
  }
  
  // End game
  function endGame() {
    cancelAnimationFrame(animationId);
    
    // Draw game over screen
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#00ff00';
    ctx.font = '40px "Courier New"';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 40);
    
    ctx.font = '24px "Courier New"';
    ctx.fillText('FINAL SCORE: ' + score, canvas.width / 2, canvas.height / 2 + 10);
    
    ctx.font = '16px "Courier New"';
    ctx.fillText('PRESS SPACE TO RETRY', canvas.width / 2, canvas.height / 2 + 50);
    
    // Reset on space
    const retryHandler = (e) => {
      if (e.code === 'Space') {
        e.preventDefault(); // Prevent page scroll
        document.removeEventListener('keydown', retryHandler);
        // Clean up game event listeners
        document.removeEventListener('keydown', keydownHandler);
        document.removeEventListener('keyup', keyupHandler);
        resetGame();
      }
    };
    
    document.addEventListener('keydown', retryHandler);
  }
  
  // Reset game
  function resetGame() {
    score = 0;
    gameOver = false;
    obstacles = [];
    obstacleTimer = 0;
    difficultyLevel = 1;
    obstacleSpeed = baseObstacleSpeed;
    obstacleFrequency = 90;
    player.y = canvas.height - 50;
    player.velocityY = 0;
    player.jumping = false;
    gameScoreEl.textContent = '0';
    
    // Re-add event listeners
    document.addEventListener('keydown', keydownHandler);
    document.addEventListener('keyup', keyupHandler);
    
    gameLoop();
  }
  
  // Start game loop
  gameLoop();
}

// High Score Animation
const highScoreEl = document.getElementById('highScore');
if (highScoreEl) {
  setInterval(() => {
    const current = parseInt(highScoreEl.textContent);
    highScoreEl.textContent = (current + Math.floor(Math.random() * 100)).toLocaleString();
  }, 2000);
}

// Add keyboard sound effect simulation (optional beep on key press)
document.addEventListener('keydown', (e) => {
  // Prevent spacebar from scrolling the page globally
  if (e.code === 'Space' && e.target === document.body) {
    e.preventDefault();
  }
  
  // You can add actual sound effects here if you have audio files
  // For now, we'll just add a visual feedback
  if (e.code === 'Space') {
    document.body.style.backgroundColor = '#001100';
    setTimeout(() => {
      document.body.style.backgroundColor = '#0a0a0a';
    }, 50);
  }
});

// Console Easter Egg
console.log('%c█████████████████████████████', 'color: #00ff00; font-size: 12px; font-family: monospace;');
console.log('%c█ WELCOME TO $PIXEL ZONE █', 'color: #00ff00; font-size: 12px; font-family: monospace;');
console.log('%c█████████████████████████████', 'color: #00ff00; font-size: 12px; font-family: monospace;');
console.log('%cYou found the secret developer console!', 'color: #00ff00; font-size: 14px; font-family: monospace;');
console.log('%cContract Address: 0x000...000', 'color: #00cc00; font-size: 12px; font-family: monospace;');
console.log('%c> PRESS START TO MOON', 'color: #00ff00; font-size: 14px; font-family: monospace; animation: blink 1s infinite;');