package com.mecanica.backend.requests;

public class LoginRequest {
	

	public LoginRequest() {
		
	}
	
	public LoginRequest(String id, String password) {
		super();
		this.id = id;
		this.password = password;
	}
	public String getUserId() {
		return id;
	}
	public void setUserId(String id) {
		this.id = id;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	private String id;
	private String password;

}