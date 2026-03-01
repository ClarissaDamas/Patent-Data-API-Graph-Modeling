from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
from selenium.common.exceptions import NoAlertPresentException
from selenium.webdriver.common.keys import Keys

bw = webdriver.Chrome() #change from firefox to chrome or microsoft

bw.get("https://busca.inpi.gov.br/pePI/servlet/LoginController?action=login")
bw.get("https://busca.inpi.gov.br/pePI/jsp/patentes/PatenteSearchBasico.jsp")
bw.maximize_window()
num_pedido = bw.find_element_by_xpath("//input[@name='NumPedido']")
num_pedido.send_keys("PI 0608671-3")

btn = bw.find_element(By.XPATH, '//*[@id="principal"]/table/tbody/tr[16]/td/font/input[1]')

btn.click()
# submit = bw.find_element_by_xpath("//input[@value='Acessar']")

# bw.request('POST', 'https://busca.inpi.gov.br/pePI/servlet/PatenteServletController', data={"NumPedido": "PI 0608671-3"})



bw.maximize_window()


