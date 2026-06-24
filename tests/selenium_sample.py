from selenium.webdriver.common.by import By
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.support.ui import Select, WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


def test_iframe_standard_actions(driver):
    wait = WebDriverWait(driver, 10)
    driver.get('http://localhost:8000')

    iframe = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, '#tdash-test-frame')))
    driver.switch_to.frame(iframe)

    wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR, '#btn-click'))).click()
    assert '通常クリック済み' in driver.find_element(By.CSS_SELECTOR, '#click-result').text

    target = wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR, '#dblclick-cell')))
    ActionChains(driver).double_click(target).perform()
    assert wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, '#cell-editor')))

    name = driver.find_element(By.CSS_SELECTOR, '#text-name')
    name.clear()
    name.send_keys('tdash')

    driver.find_element(By.CSS_SELECTOR, '#check-a').click()
    driver.find_element(By.CSS_SELECTOR, '#radio-pro').click()

    Select(driver.find_element(By.CSS_SELECTOR, '#select-single')).select_by_value('osaka')

    driver.switch_to.default_content()
    wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR, '#parent-click'))).click()
