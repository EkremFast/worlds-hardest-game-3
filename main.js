document.body.appendChild(canvasElement);

window.onload = function(event) {
	init();
};

window.onresize = function(event) {
	measure();
};

document.addEventListener("fullscreenchange", function() {
	FSOn = !!document.fullscreenElement;
	measure();
});

document.addEventListener("webkitfullscreenchange", function() {
	FSOn = !!document.webkitFullscreenElement;
	measure();
});


function init() {
	muteMusic = false;
    muteSFX = false;
	measure();
	recreateWalls();
	//recreateWalls_stroke();
	
	setInterval(function() {
		update();
		draw();
	}, 1000/FPS);
	
	state = "preloader";
	initPreloader();
}

function update() {
	resetMouse();
	hotkeys();
	runGameTimer();
	if ((state == "game" || state == "main_menu") && playerInited && player!=null) {
		if (!paused) {
			if(player.doorPause == false){
			 updateEnemies();
			 updatePlayer();
			 updateCoins();
			
			 
			 updateColorKeys();
			 updateInstructions();
			 winLevel();
			}
			else 
				playerStop();
			updateDoors();
			updateKeys();
			
			
		}
		updatePlayerRainbow();
	} else if (state == "preloader") {
		updatePreloader();
	} else if (state == "intermission") {
		if (!paused)
			updateIntermission();
	} else if (state == "level_select") {
		updateEnemies();
		updatePlayerRainbow();
	} else if (state == "finish") {
		updateFinish();
	}
}

function draw() {
	canvas.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
	
	if (state == "game" || state == "main_menu") {
		drawWalls_fill();
		drawChecks();
		drawWalls_stroke();
		drawCoins();
		drawKeys();
		drawColorKeys();
		drawDoors();
		drawEnemies();
		if(player.doorPause==false)
		 drawPlayer();
		drawInstructions();
		if (mobile) {
            drawMobileControls();
        }
		if(state == "main_menu")
		 drawMainMenu();
	} else if (state == "preloader") {
		drawPreloader();
	} else if (state == "intermission") {
		if(intermissionTimer !=0)
		 drawIntermission();
	    
	} 
	 else if (state == "main_menu") {
		drawMainMenu();
		true;
	} else if (state == "level_select") {
		drawLevelSelect();
	} else if (state == "finish") {
		drawFinish();
	}
	if (state == "game" || state == "intermission" )
		drawIGMenu();
	if (state == "game" || state == "level_select" || state == "main_menu")
		drawBars();
	if (!mobile) {
        mobileControls();
    }
	drawFullscreenButton();
	drawBorder();

	// debug
	/*canvas.fillStyle = "blue";
	canvas.font = "Bold " + cwh(16) + "px Arial";
canvas.textAlign = "left";
	canvas.fillText("DEBUG: " + mouseX + ", " + mouseY + " / " +
Math.floor(mouseX / TILE_SIZE) + ", " + Math.floor(mouseY / TILE_SIZE), 7, 60 + cwh(BAR_TEXT_FIX)); */
	/*canvas.fillText("DEBUG: " + mouseX + ", " + mouseY + " / " +
		canvasWidth + ", " + canvasHeight, 7, 60 + BAR_TEXT_FIX);
	canvas.fillText(localStorage["whg3_deaths"] + ", " + localStorage["whg3_level"], cwh(7) + os.x, cwh(60 + BAR_TEXT_FIX) + os.y);
	canvas.fillText("DEBUG: " + enemies[23][0].simpleX + ", " + enemies[23][0].simpleY, 7, 60 + cwh(BAR_TEXT_FIX));*/
	
}

function measure() {
	if (mobile) {
        canvasWidth = (window.innerWidth > 0) ? window.innerWidth : screen.width;
        canvasHeight = (window.innerHeight > 0) ? window.innerHeight : screen.height;

        canvasElement.width = canvasWidth;
        canvasElement.height = canvasHeight;

        calcOffset();
    } else {
        var viewportWidth = (window.innerWidth > 0) ? window.innerWidth : screen.width;
        var viewportHeight = (window.innerHeight > 0) ? window.innerHeight : screen.height;
        var canvasRatio = CANVAS_WIDTH / CANVAS_HEIGHT;
        var viewportRatio = viewportWidth / viewportHeight;
        var renderedWidth;
        var renderedHeight;

        if (viewportRatio > canvasRatio) {
            renderedHeight = viewportHeight;
            renderedWidth = renderedHeight * canvasRatio;
        } else {
            renderedWidth = viewportWidth;
            renderedHeight = renderedWidth / canvasRatio;
        }

        canvasElement.style.width = renderedWidth + "px";
        canvasElement.style.height = renderedHeight + "px";
        canvasElement.style.left = ((viewportWidth - renderedWidth) / 2) + "px";
        canvasElement.style.top = ((viewportHeight - renderedHeight) / 2) + "px";

        canvasWidth = renderedWidth;
        canvasHeight = renderedHeight;
    }
}

function goFullScreen() {
    var fullscreenElement = document.documentElement;
    var request =
        fullscreenElement.requestFullscreen ||
        fullscreenElement.webkitRequestFullscreen ||
        fullscreenElement.mozRequestFullScreen;

    if (request)
        request.call(fullscreenElement);
}

function exitFullScreen() {
    var exit = document.exitFullscreen ||
        document.webkitExitFullscreen ||
        document.mozCancelFullScreen;

    if (exit)
        exit.call(document);
}

function drawFullscreenButton() {
	canvas.fillStyle = "white";
	canvas.font = cwh(30) + "px Arial";
	canvas.textAlign = "center";
	if (FSOn)
		canvas.fillText("EXIT FULLSCREEN", cwh(CANVAS_WIDTH / 2) + os.x, cwh(CANVAS_HEIGHT - BAR_HEIGHT / 2 + BAR_TEXT_FIX) + os.y);
	else
		canvas.fillText("GO FULLSCREEN",  cwh(CANVAS_WIDTH / 2) + os.x, cwh(CANVAS_HEIGHT - BAR_HEIGHT / 2 + BAR_TEXT_FIX) + os.y);
}