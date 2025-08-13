window.onload = () => 
    {
    const wings = document.querySelector('.wings');
    if (!wings) 
        {
        console.error("Fan blades (.wings) element not found!");
        return;
    }
    let rotation = 0;
    let interval = null;
    const speeds = [0, 3, 8, 15]; 
    window.setSpeed = function(speedIndex) {
        if (interval) {
            clearInterval(interval);
            interval = null;
        }
        if (speedIndex === 0) 
            {
            console.log("Fan stopped");
            return;
           }
        console.log(` Fan speed set to ${speedIndex}`);
        interval = setInterval(() => 
            {
            rotation = (rotation + speeds[speedIndex]) % 360;
            wings.style.transform = `rotate(${rotation}deg)`;
        }, 10);
    }
}