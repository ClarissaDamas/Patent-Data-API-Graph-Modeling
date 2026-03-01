from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.common.keys import Keys

driver = webdriver.Chrome() 
APIkey =  '374qR0uh.J3lpqIoLxuFR2kBbb2L6m7I77yahHKuw'
TheApi = 'https://search.patentsview.org/swagger-ui/'

driver.implicitly_wait(10)
driver.get(TheApi)

button = driver.find_element(By.XPATH, '//*[@id="swagger-ui"]/div/div[2]/div[2]/section/div/button').click()

input = driver.find_element(By.XPATH, '//*[@id="swagger-ui"]/div/div[2]/div[2]/section/div/div/div[2]/div/div/div[2]/div/form/div[1]/div/div[4]/section/input').send_keys(APIkey)

Authorize = driver.find_element(By.XPATH, '//*[@id="swagger-ui"]/div/div[2]/div[2]/section/div/div/div[2]/div/div/div[2]/div/form/div[2]/button[1]').click()

close = driver.find_element(By.XPATH, '//*[@id="swagger-ui"]/div/div[2]/div[2]/section/div/div/div[2]/div/div/div[1]/button').click()

