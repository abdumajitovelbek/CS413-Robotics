var __interpretation_started_timestamp__;
var pi = 3.141592653589793;

var A;

var amps;

var f;

var gyro;

var str;

var t;

var t0;

var t_us;

var theta_l;

var theta_r;

var u;

var main = function()
{
	__interpretation_started_timestamp__ = Date.now();
	
	brick.encoder(E3).reset();
	brick.encoder(E4).reset();
	
	script.removeFile("lab9_gyro.csv");
	
	amps = [ 30, 60, 150 ];
	str = "t_us,gz_cal,gz_raw,encL,encR,u,t_ms,phase\n";
	script.writeToFile("lab9_gyro.csv", str);
	
	var csvBuffer = '';
	var bufferedRows = 0;
	function flushGyroRows() {
	    if (bufferedRows > 0) {
	        script.writeToFile('lab9_gyro.csv', csvBuffer);
	        csvBuffer = '';
	        bufferedRows = 0;
	    }
	}
	function logGyroRow(phase, u, t) {
	    var sensor = brick.gyroscope();
	    var g = sensor.read();
	    var rawZ = sensor.readRawData()[2];
	    var left = brick.encoder('E4').read();
	    var right = brick.encoder('E3').read();
	    csvBuffer += [g[3], g[2], rawZ, left, right, u, t, phase].join(',') + '\n';
	    bufferedRows++;
	    if (bufferedRows === 50) {
	        flushGyroRows();
	    }
	}
	
	brick.playSound("media/beep.wav");
	
	script.wait(120000);
	
	brick.playSound("media/beep.wav");
	
	u = 0.0;
	t0 = (Date.now() - __interpretation_started_timestamp__);
	t = t0;
	
	while (t - t0 < 180000) {
		t = (Date.now() - __interpretation_started_timestamp__);
		theta_l = brick.encoder(E4).read();
		theta_r = brick.encoder(E3).read();
		gyro = brick.gyroscope().read()[2];
		t_us = brick.gyroscope().read()[3];
		logGyroRow('static', u, t);
		
		script.wait(10);
		
	}
	brick.playSound("media/beep.wav");
	
	t0 = (Date.now() - __interpretation_started_timestamp__);
	t = t0;
	
	while (t - t0 < 36000) {
		t = (Date.now() - __interpretation_started_timestamp__);
		A = amps[Math.min(2, Math.floor((t - t0) / 12000))];
		f = Math.sin(2 * pi * (t - t0) / 4000);
		u = Math.max(-100, Math.min(100, A * f));
		theta_l = brick.encoder(E4).read();
		theta_r = brick.encoder(E3).read();
		gyro = brick.gyroscope().read()[2];
		t_us = brick.gyroscope().read()[3];
		brick.motor(M3).setPower(u);
		
		brick.motor(M4).setPower(-u);
		
		logGyroRow('sin', u, t);
		
		script.wait(10);
		
	}
	brick.playSound("media/beep.wav");
	
	t0 = (Date.now() - __interpretation_started_timestamp__);
	t = t0;
	
	while (t - t0 < 36000) {
		t = (Date.now() - __interpretation_started_timestamp__);
		A = amps[Math.min(2, Math.floor((t - t0) / 12000))];
		f = (function (x) { return (x>0) - (x<0) } (Math.sin(2 * pi * (t - t0) / 4000)));
		u = Math.max(-100, Math.min(100, A * f));
		theta_l = brick.encoder(E4).read();
		theta_r = brick.encoder(E3).read();
		gyro = brick.gyroscope().read()[2];
		t_us = brick.gyroscope().read()[3];
		brick.motor(M3).setPower(u);
		
		brick.motor(M4).setPower(-u);
		
		logGyroRow('rect', u, t);
		
		script.wait(10);
		
	}
	brick.motor(M3).powerOff();
	brick.motor(M4).powerOff();
	
	u = 0.0;
	t0 = (Date.now() - __interpretation_started_timestamp__);
	t = t0;
	
	while (t - t0 < 3000) {
		t = (Date.now() - __interpretation_started_timestamp__);
		theta_l = brick.encoder(E4).read();
		theta_r = brick.encoder(E3).read();
		gyro = brick.gyroscope().read()[2];
		t_us = brick.gyroscope().read()[3];
		logGyroRow('rest', u, t);
		
		script.wait(10);
		
	}
	brick.playSound("media/beep.wav");
	
	script.wait(700);
	
	flushGyroRows();
	
	brick.playSound("media/beep.wav");
	
	return;
}
