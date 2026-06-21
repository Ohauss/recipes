import "./main.min.js";
import { s as slideUp, a as slideToggle, d as dataMediaQueries } from "./common.min.js";
import "./text.min.js";
let formValidate = {
  getErrors(form) {
    let error = 0;
    let formRequiredItems = form.querySelectorAll("[required]");
    if (formRequiredItems.length) {
      formRequiredItems.forEach((formRequiredItem) => {
        if ((formRequiredItem.offsetParent !== null || formRequiredItem.tagName === "SELECT") && !formRequiredItem.disabled) {
          error += this.validateInput(formRequiredItem);
        }
      });
    }
    return error;
  },
  validateInput(formRequiredItem) {
    let error = 0;
    if (formRequiredItem.type === "email") {
      formRequiredItem.value = formRequiredItem.value.replace(" ", "");
      if (this.emailTest(formRequiredItem)) {
        this.addError(formRequiredItem);
        this.removeSuccess(formRequiredItem);
        error++;
      } else {
        this.removeError(formRequiredItem);
        this.addSuccess(formRequiredItem);
      }
    } else if (formRequiredItem.type === "checkbox" && !formRequiredItem.checked) {
      this.addError(formRequiredItem);
      this.removeSuccess(formRequiredItem);
      error++;
    } else {
      if (!formRequiredItem.value.trim()) {
        this.addError(formRequiredItem);
        this.removeSuccess(formRequiredItem);
        error++;
      } else {
        this.removeError(formRequiredItem);
        this.addSuccess(formRequiredItem);
      }
    }
    return error;
  },
  addError(formRequiredItem) {
    formRequiredItem.classList.add("--form-error");
    formRequiredItem.parentElement.classList.add("--form-error");
    let inputError = formRequiredItem.parentElement.querySelector("[data-fls-form-error]");
    if (inputError) formRequiredItem.parentElement.removeChild(inputError);
    if (formRequiredItem.dataset.flsFormErrtext) {
      formRequiredItem.parentElement.insertAdjacentHTML("beforeend", `<div data-fls-form-error>${formRequiredItem.dataset.flsFormErrtext}</div>`);
    }
  },
  removeError(formRequiredItem) {
    formRequiredItem.classList.remove("--form-error");
    formRequiredItem.parentElement.classList.remove("--form-error");
    if (formRequiredItem.parentElement.querySelector("[data-fls-form-error]")) {
      formRequiredItem.parentElement.removeChild(formRequiredItem.parentElement.querySelector("[data-fls-form-error]"));
    }
  },
  addSuccess(formRequiredItem) {
    formRequiredItem.classList.add("--form-success");
    formRequiredItem.parentElement.classList.add("--form-success");
  },
  removeSuccess(formRequiredItem) {
    formRequiredItem.classList.remove("--form-success");
    formRequiredItem.parentElement.classList.remove("--form-success");
  },
  removeFocus(formRequiredItem) {
    formRequiredItem.classList.remove("--form-focus");
    formRequiredItem.parentElement.classList.remove("--form-focus");
  },
  formClean(form) {
    form.reset();
    setTimeout(() => {
      let inputs = form.querySelectorAll("input,textarea");
      for (let index = 0; index < inputs.length; index++) {
        const el = inputs[index];
        formValidate.removeFocus(el);
        formValidate.removeSuccess(el);
        formValidate.removeError(el);
      }
      let checkboxes = form.querySelectorAll('input[type="checkbox"]');
      if (checkboxes.length) {
        checkboxes.forEach((checkbox) => {
          checkbox.checked = false;
        });
      }
      if (window["flsSelect"]) {
        let selects = form.querySelectorAll("select[data-fls-select]");
        if (selects.length) {
          selects.forEach((select) => {
            window["flsSelect"].selectBuild(select);
          });
        }
      }
    }, 0);
  },
  emailTest(formRequiredItem) {
    return !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,8})+$/.test(formRequiredItem.value);
  }
};
class SelectConstructor {
  constructor(props, data = null) {
    let defaultConfig = {
      init: true,
      speed: 500
    };
    this.config = Object.assign(defaultConfig, props);
    this.selectClasses = {
      classSelect: "select",
      // Головний блок
      classSelectBody: "select__body",
      // Тіло селекту
      classSelectTitle: "select__title",
      // Заголовок
      classSelectValue: "select__value",
      // Значення у заголовку
      classSelectLabel: "select__label",
      // Лабел
      classSelectInput: "select__input",
      // Поле введення
      classSelectText: "select__text",
      // Оболонка текстових даних
      classSelectLink: "select__link",
      // Посилання в елементі
      classSelectOptions: "select__options",
      // Випадаючий список
      classSelectOptionsScroll: "select__scroll",
      // Оболонка при скролі
      classSelectOption: "select__option",
      // Пункт
      classSelectContent: "select__content",
      // Оболонка контенту в заголовку
      classSelectRow: "select__row",
      // Ряд
      classSelectData: "select__asset",
      // Додаткові дані
      classSelectDisabled: "--select-disabled",
      // Заборонено
      classSelectTag: "--select-tag",
      // Клас тега
      classSelectOpen: "--select-open",
      // Список відкритий
      classSelectActive: "--select-active",
      // Список вибрано
      classSelectFocus: "--select-focus",
      // Список у фокусі
      classSelectMultiple: "--select-multiple",
      // Мультивибір
      classSelectCheckBox: "--select-checkbox",
      // Стиль чекбоксу
      classSelectOptionSelected: "--select-selected",
      // Вибраний пункт
      classSelectPseudoLabel: "--select-pseudo-label"
      // Псевдолейбл
    };
    this._this = this;
    if (this.config.init) {
      const selectItems = data ? document.querySelectorAll(data) : document.querySelectorAll("select[data-fls-select]");
      if (selectItems.length) {
        this.selectsInit(selectItems);
      }
    }
  }
  // Конструктор CSS класу
  getSelectClass(className) {
    return `.${className}`;
  }
  // Геттер елементів псевдоселекту
  getSelectElement(selectItem, className) {
    return {
      originalSelect: selectItem.querySelector("select"),
      selectElement: selectItem.querySelector(this.getSelectClass(className))
    };
  }
  // Функція ініціалізації всіх селектів
  selectsInit(selectItems) {
    selectItems.forEach((originalSelect, index) => {
      this.selectInit(originalSelect, index + 1);
    });
    document.addEventListener(
      "click",
      (function(e) {
        this.selectsActions(e);
      }).bind(this)
    );
    document.addEventListener(
      "keydown",
      (function(e) {
        this.selectsActions(e);
      }).bind(this)
    );
    document.addEventListener(
      "focusin",
      (function(e) {
        this.selectsActions(e);
      }).bind(this)
    );
    document.addEventListener(
      "focusout",
      (function(e) {
        this.selectsActions(e);
      }).bind(this)
    );
  }
  // Функція ініціалізації конкретного селекту
  selectInit(originalSelect, index) {
    index ? originalSelect.dataset.flsSelectId = index : null;
    if (originalSelect.options.length) {
      const _this = this;
      let selectItem = document.createElement("div");
      selectItem.classList.add(this.selectClasses.classSelect);
      originalSelect.parentNode.insertBefore(selectItem, originalSelect);
      selectItem.appendChild(originalSelect);
      originalSelect.hidden = true;
      if (this.getSelectPlaceholder(originalSelect)) {
        originalSelect.dataset.placeholder = this.getSelectPlaceholder(originalSelect).value;
        if (this.getSelectPlaceholder(originalSelect).label.show) {
          const selectItemTitle = this.getSelectElement(
            selectItem,
            this.selectClasses.classSelectTitle
          ).selectElement;
          selectItemTitle.insertAdjacentHTML(
            "afterbegin",
            `<span class="${this.selectClasses.classSelectLabel}">${this.getSelectPlaceholder(originalSelect).label.text ? this.getSelectPlaceholder(originalSelect).label.text : this.getSelectPlaceholder(originalSelect).value}</span>`
          );
        }
      }
      selectItem.insertAdjacentHTML(
        "beforeend",
        `<div class="${this.selectClasses.classSelectBody}"><div hidden class="${this.selectClasses.classSelectOptions}"></div></div>`
      );
      this.selectBuild(originalSelect);
      originalSelect.dataset.flsSelectSpeed = originalSelect.dataset.flsSelectSpeed ? originalSelect.dataset.flsSelectSpeed : this.config.speed;
      this.config.speed = +originalSelect.dataset.flsSelectSpeed;
      originalSelect.addEventListener("change", function(e) {
        _this.selectChange(e);
      });
    }
  }
  // Конструктор псевдоселекту
  selectBuild(originalSelect) {
    const selectItem = originalSelect.parentElement;
    if (originalSelect.id) {
      selectItem.id = originalSelect.id;
      originalSelect.removeAttribute("id");
    }
    selectItem.dataset.flsSelectId = originalSelect.dataset.flsSelectId;
    originalSelect.dataset.flsSelectModif ? selectItem.classList.add(
      `select--${originalSelect.dataset.flsSelectModif}`
    ) : null;
    originalSelect.multiple ? selectItem.classList.add(this.selectClasses.classSelectMultiple) : selectItem.classList.remove(this.selectClasses.classSelectMultiple);
    originalSelect.hasAttribute("data-fls-select-checkbox") && originalSelect.multiple ? selectItem.classList.add(this.selectClasses.classSelectCheckBox) : selectItem.classList.remove(this.selectClasses.classSelectCheckBox);
    this.setSelectTitleValue(selectItem, originalSelect);
    this.setOptions(selectItem, originalSelect);
    originalSelect.hasAttribute("data-fls-select-search") ? this.searchActions(selectItem) : null;
    originalSelect.hasAttribute("data-fls-select-open") ? this.selectAction(selectItem) : null;
    this.selectDisabled(selectItem, originalSelect);
  }
  // Функція реакцій на події
  selectsActions(e) {
    const t = e.target, type = e.type;
    const isSelect = t.closest(
      this.getSelectClass(this.selectClasses.classSelect)
    );
    const isTag = t.closest(
      this.getSelectClass(this.selectClasses.classSelectTag)
    );
    if (!isSelect && !isTag) return this.selectsСlose();
    const selectItem = isSelect || document.querySelector(
      `.${this.selectClasses.classSelect}[data-fls-select-id="${isTag.dataset.flsSelectId}"]`
    );
    const originalSelect = this.getSelectElement(selectItem).originalSelect;
    if (originalSelect.disabled) return;
    if (type === "click") {
      const tag = t.closest(
        this.getSelectClass(this.selectClasses.classSelectTag)
      );
      const title = t.closest(
        this.getSelectClass(this.selectClasses.classSelectTitle)
      );
      const option = t.closest(
        this.getSelectClass(this.selectClasses.classSelectOption)
      );
      if (tag) {
        const optionItem = document.querySelector(
          `.${this.selectClasses.classSelect}[data-fls-select-id="${tag.dataset.flsSelectId}"] .select__option[data-fls-select-value="${tag.dataset.flsSelectValue}"]`
        );
        this.optionAction(selectItem, originalSelect, optionItem);
      } else if (title) {
        this.selectAction(selectItem);
      } else if (option) {
        this.optionAction(selectItem, originalSelect, option);
      }
    } else if (type === "focusin" || type === "focusout") {
      if (isSelect)
        selectItem.classList.toggle(
          this.selectClasses.classSelectFocus,
          type === "focusin"
        );
    } else if (type === "keydown" && e.code === "Escape") {
      this.selectsСlose();
    }
  }
  // Функція закриття всіх селектів
  selectsСlose(selectOneGroup) {
    const selectsGroup = selectOneGroup ? selectOneGroup : document;
    const selectActiveItems = selectsGroup.querySelectorAll(
      `${this.getSelectClass(this.selectClasses.classSelect)}${this.getSelectClass(this.selectClasses.classSelectOpen)}`
    );
    if (selectActiveItems.length) {
      selectActiveItems.forEach((selectActiveItem) => {
        this.selectСlose(selectActiveItem);
      });
    }
  }
  // Функція закриття конкретного селекту
  selectСlose(selectItem) {
    const originalSelect = this.getSelectElement(selectItem).originalSelect;
    const selectOptions = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptions
    ).selectElement;
    if (!selectOptions.classList.contains("_slide")) {
      selectItem.classList.remove(this.selectClasses.classSelectOpen);
      slideUp(selectOptions, originalSelect.dataset.flsSelectSpeed);
      setTimeout(() => {
        selectItem.style.zIndex = "";
      }, originalSelect.dataset.flsSelectSpeed);
    }
  }
  // Функція відкриття/закриття конкретного селекту
  selectAction(selectItem) {
    const originalSelect = this.getSelectElement(selectItem).originalSelect;
    const selectOptions = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptions
    ).selectElement;
    selectOptions.querySelectorAll(
      `.${this.selectClasses.classSelectOption}`
    );
    const selectOpenzIndex = originalSelect.dataset.flsSelectZIndex ? originalSelect.dataset.flsSelectZIndex : 3;
    this.setOptionsPosition(selectItem);
    if (originalSelect.closest("[data-fls-select-one]")) {
      const selectOneGroup = originalSelect.closest("[data-fls-select-one]");
      this.selectsСlose(selectOneGroup);
    }
    setTimeout(() => {
      if (!selectOptions.classList.contains("--slide")) {
        selectItem.classList.toggle(this.selectClasses.classSelectOpen);
        slideToggle(selectOptions, originalSelect.dataset.flsSelectSpeed);
        if (selectItem.classList.contains(this.selectClasses.classSelectOpen)) {
          selectItem.style.zIndex = selectOpenzIndex;
        } else {
          setTimeout(() => {
            selectItem.style.zIndex = "";
          }, originalSelect.dataset.flsSelectSpeed);
        }
      }
    }, 10);
  }
  // Сеттер значення заголовка селекту
  setSelectTitleValue(selectItem, originalSelect) {
    const selectItemBody = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectBody
    ).selectElement;
    const selectItemTitle = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectTitle
    ).selectElement;
    if (selectItemTitle) selectItemTitle.remove();
    selectItemBody.insertAdjacentHTML(
      "afterbegin",
      this.getSelectTitleValue(selectItem, originalSelect)
    );
    originalSelect.hasAttribute("data-fls-select-search") ? this.searchActions(selectItem) : null;
  }
  // Конструктор значення заголовка
  getSelectTitleValue(selectItem, originalSelect) {
    let selectTitleValue = this.getSelectedOptionsData(originalSelect, 2).html;
    if (originalSelect.multiple && originalSelect.hasAttribute("data-fls-select-tags")) {
      selectTitleValue = this.getSelectedOptionsData(originalSelect).elements.map(
        (option) => `<span role="button" data-fls-select-id="${selectItem.dataset.flsSelectId}" data-fls-select-value="${option.value}" class="--select-tag">${this.getSelectElementContent(option)}</span>`
      ).join("");
      if (originalSelect.dataset.flsSelectTags && document.querySelector(originalSelect.dataset.flsSelectTags)) {
        document.querySelector(originalSelect.dataset.flsSelectTags).innerHTML = selectTitleValue;
        if (originalSelect.hasAttribute("data-fls-select-search"))
          selectTitleValue = false;
      }
    }
    selectTitleValue = selectTitleValue.length ? selectTitleValue : originalSelect.dataset.flsSelectPlaceholder || "";
    if (!originalSelect.hasAttribute("data-fls-select-tags")) {
      selectTitleValue = selectTitleValue ? selectTitleValue.map((item) => item.replace(/"/g, "&quot;")) : "";
    }
    let pseudoAttribute = "";
    let pseudoAttributeClass = "";
    if (originalSelect.hasAttribute("data-fls-select-pseudo-label")) {
      pseudoAttribute = originalSelect.dataset.flsSelectPseudoLabel ? ` data-fls-select-pseudo-label="${originalSelect.dataset.flsSelectPseudoLabel}"` : ` data-fls-select-pseudo-label="Заповніть атрибут"`;
      pseudoAttributeClass = ` ${this.selectClasses.classSelectPseudoLabel}`;
    }
    this.getSelectedOptionsData(originalSelect).values.length ? selectItem.classList.add(this.selectClasses.classSelectActive) : selectItem.classList.remove(this.selectClasses.classSelectActive);
    if (originalSelect.hasAttribute("data-fls-select-search")) {
      return `<div class="${this.selectClasses.classSelectTitle}"><span${pseudoAttribute} class="${this.selectClasses.classSelectValue}"><input autocomplete="off" type="text" placeholder="${selectTitleValue}" data-fls-select-placeholder="${selectTitleValue}" class="${this.selectClasses.classSelectInput}"></span></div>`;
    } else {
      const customClass = this.getSelectedOptionsData(originalSelect).elements.length && this.getSelectedOptionsData(originalSelect).elements[0].dataset.flsSelectClass ? ` ${this.getSelectedOptionsData(originalSelect).elements[0].dataset.flsSelectClass}` : "";
      return `<button type="button" class="${this.selectClasses.classSelectTitle}"><span${pseudoAttribute} class="${this.selectClasses.classSelectValue}${pseudoAttributeClass}"><span class="${this.selectClasses.classSelectContent}${customClass}">${selectTitleValue}</span></span></button>`;
    }
  }
  // Конструктор даних для значення заголовка
  getSelectElementContent(selectOption) {
    const selectOptionData = selectOption.dataset.flsSelectAsset ? `${selectOption.dataset.flsSelectAsset}` : "";
    const selectOptionDataHTML = selectOptionData.indexOf("img") >= 0 ? `<img src="${selectOptionData}" alt="">` : selectOptionData;
    let selectOptionContentHTML = ``;
    selectOptionContentHTML += selectOptionData ? `<span class="${this.selectClasses.classSelectRow}">` : "";
    selectOptionContentHTML += selectOptionData ? `<span class="${this.selectClasses.classSelectData}">` : "";
    selectOptionContentHTML += selectOptionData ? selectOptionDataHTML : "";
    selectOptionContentHTML += selectOptionData ? `</span>` : "";
    selectOptionContentHTML += selectOptionData ? `<span class="${this.selectClasses.classSelectText}">` : "";
    selectOptionContentHTML += selectOption.textContent;
    selectOptionContentHTML += selectOptionData ? `</span>` : "";
    selectOptionContentHTML += selectOptionData ? `</span>` : "";
    return selectOptionContentHTML;
  }
  // Отримання даних плейсхолдера
  getSelectPlaceholder(originalSelect) {
    const selectPlaceholder = Array.from(originalSelect.options).find(
      (option) => !option.value
    );
    if (selectPlaceholder) {
      return {
        value: selectPlaceholder.textContent,
        show: selectPlaceholder.hasAttribute("data-fls-select-show"),
        label: {
          show: selectPlaceholder.hasAttribute("data-fls-select-label"),
          text: selectPlaceholder.dataset.flsSelectLabel
        }
      };
    }
  }
  // Отримання даних із вибраних елементів
  getSelectedOptionsData(originalSelect, type) {
    let selectedOptions = [];
    if (originalSelect.multiple) {
      selectedOptions = Array.from(originalSelect.options).filter((option) => option.value).filter((option) => option.selected);
    } else {
      selectedOptions.push(
        originalSelect.options[originalSelect.selectedIndex]
      );
    }
    return {
      elements: selectedOptions.map((option) => option),
      values: selectedOptions.filter((option) => option.value).map((option) => option.value),
      html: selectedOptions.map(
        (option) => this.getSelectElementContent(option)
      )
    };
  }
  // Конструктор елементів списку
  getOptions(originalSelect) {
    const selectOptionsScroll = originalSelect.hasAttribute(
      "data-fls-select-scroll"
    ) ? `` : "";
    +originalSelect.dataset.flsSelectScroll ? +originalSelect.dataset.flsSelectScroll : null;
    let selectOptions = Array.from(originalSelect.options);
    if (selectOptions.length > 0) {
      let selectOptionsHTML = ``;
      if (this.getSelectPlaceholder(originalSelect) && !this.getSelectPlaceholder(originalSelect).show || originalSelect.multiple) {
        selectOptions = selectOptions.filter((option) => option.value);
      }
      selectOptionsHTML += `<div ${selectOptionsScroll} ${""} class="${this.selectClasses.classSelectOptionsScroll}">`;
      selectOptions.forEach((selectOption) => {
        selectOptionsHTML += this.getOption(selectOption, originalSelect);
      });
      selectOptionsHTML += `</div>`;
      return selectOptionsHTML;
    }
  }
  // Конструктор конкретного елемента списку
  getOption(selectOption, originalSelect) {
    const selectOptionSelected = selectOption.selected && originalSelect.multiple ? ` ${this.selectClasses.classSelectOptionSelected}` : "";
    const selectOptionHide = selectOption.selected && !originalSelect.hasAttribute("data-fls-select-show-selected") && !originalSelect.multiple ? `hidden` : ``;
    const selectOptionClass = selectOption.dataset.flsSelectClass ? ` ${selectOption.dataset.flsSelectClass}` : "";
    const selectOptionLink = selectOption.dataset.flsSelectHref ? selectOption.dataset.flsSelectHref : false;
    const selectOptionLinkTarget = selectOption.hasAttribute(
      "data-fls-select-href-blank"
    ) ? `target="_blank"` : "";
    let selectOptionHTML = ``;
    selectOptionHTML += selectOptionLink ? `<a ${selectOptionLinkTarget} ${selectOptionHide} href="${selectOptionLink}" data-fls-select-value="${selectOption.value}" class="${this.selectClasses.classSelectOption}${selectOptionClass}${selectOptionSelected}">` : `<button ${selectOptionHide} class="${this.selectClasses.classSelectOption}${selectOptionClass}${selectOptionSelected}" data-fls-select-value="${selectOption.value}" type="button">`;
    selectOptionHTML += this.getSelectElementContent(selectOption);
    selectOptionHTML += selectOptionLink ? `</a>` : `</button>`;
    return selectOptionHTML;
  }
  // Сеттер елементів списку (options)
  setOptions(selectItem, originalSelect) {
    const selectItemOptions = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptions
    ).selectElement;
    selectItemOptions.innerHTML = this.getOptions(originalSelect);
  }
  // Визначаємо, де видобразити випадаючий список
  setOptionsPosition(selectItem) {
    const originalSelect = this.getSelectElement(selectItem).originalSelect;
    const selectOptions = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptions
    ).selectElement;
    const selectItemScroll = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptionsScroll
    ).selectElement;
    const customMaxHeightValue = +originalSelect.dataset.flsSelectScroll ? `${+originalSelect.dataset.flsSelectScroll}px` : ``;
    const selectOptionsPosMargin = +originalSelect.dataset.flsSelectOptionsMargin ? +originalSelect.dataset.flsSelectOptionsMargin : 10;
    if (!selectItem.classList.contains(this.selectClasses.classSelectOpen)) {
      selectOptions.hidden = false;
      const selectItemScrollHeight = selectItemScroll.offsetHeight ? selectItemScroll.offsetHeight : parseInt(
        window.getComputedStyle(selectItemScroll).getPropertyValue("max-height")
      );
      const selectOptionsHeight = selectOptions.offsetHeight > selectItemScrollHeight ? selectOptions.offsetHeight : selectItemScrollHeight + selectOptions.offsetHeight;
      const selectOptionsScrollHeight = selectOptionsHeight - selectItemScrollHeight;
      selectOptions.hidden = true;
      const selectItemHeight = selectItem.offsetHeight;
      const selectItemPos = selectItem.getBoundingClientRect().top;
      const selectItemTotal = selectItemPos + selectOptionsHeight + selectItemHeight + selectOptionsScrollHeight;
      const selectItemResult = window.innerHeight - (selectItemTotal + selectOptionsPosMargin);
      if (selectItemResult < 0) {
        const newMaxHeightValue = selectOptionsHeight + selectItemResult;
        if (newMaxHeightValue < 100) {
          selectItem.classList.add("select--show-top");
          selectItemScroll.style.maxHeight = selectItemPos < selectOptionsHeight ? `${selectItemPos - (selectOptionsHeight - selectItemPos)}px` : customMaxHeightValue;
        } else {
          selectItem.classList.remove("select--show-top");
          selectItemScroll.style.maxHeight = `${newMaxHeightValue}px`;
        }
      }
    } else {
      setTimeout(() => {
        selectItem.classList.remove("select--show-top");
        selectItemScroll.style.maxHeight = customMaxHeightValue;
      }, +originalSelect.dataset.flsSelectSpeed);
    }
  }
  // Обробник кліку на пункт списку
  optionAction(selectItem, originalSelect, optionItem) {
    const optionsBox = selectItem.querySelector(
      this.getSelectClass(this.selectClasses.classSelectOptions)
    );
    if (optionsBox.classList.contains("--slide")) return;
    if (originalSelect.multiple) {
      optionItem.classList.toggle(this.selectClasses.classSelectOptionSelected);
      const selectedEls = this.getSelectedOptionsData(originalSelect).elements;
      for (const el of selectedEls) {
        el.removeAttribute("selected");
      }
      const selectedUI = selectItem.querySelectorAll(
        this.getSelectClass(this.selectClasses.classSelectOptionSelected)
      );
      for (const el of selectedUI) {
        const val = el.dataset.flsSelectValue;
        const opt = originalSelect.querySelector(`option[value="${val}"]`);
        if (opt) opt.setAttribute("selected", "selected");
      }
    } else {
      if (!originalSelect.hasAttribute("data-fls-select-show-selected")) {
        setTimeout(() => {
          const hiddenOpt = selectItem.querySelector(
            `${this.getSelectClass(this.selectClasses.classSelectOption)}[hidden]`
          );
          if (hiddenOpt) hiddenOpt.hidden = false;
          optionItem.hidden = true;
        }, this.config.speed);
      }
      originalSelect.value = optionItem.dataset.flsSelectValue || optionItem.textContent;
      this.selectAction(selectItem);
    }
    this.setSelectTitleValue(selectItem, originalSelect);
    this.setSelectChange(originalSelect);
  }
  // Реакція на зміну оригінального select
  selectChange(e) {
    const originalSelect = e.target;
    this.selectBuild(originalSelect);
    this.setSelectChange(originalSelect);
  }
  // Обробник зміни у селекті
  setSelectChange(originalSelect) {
    if (originalSelect.hasAttribute("data-fls-select-validate")) {
      formValidate.validateInput(originalSelect);
    }
    if (originalSelect.hasAttribute("data-fls-select-submit") && originalSelect.value) {
      let tempButton = document.createElement("button");
      tempButton.type = "submit";
      originalSelect.closest("form").append(tempButton);
      tempButton.click();
      tempButton.remove();
    }
    const selectItem = originalSelect.parentElement;
    this.selectCallback(selectItem, originalSelect);
  }
  // Обробник disabled
  selectDisabled(selectItem, originalSelect) {
    if (originalSelect.disabled) {
      selectItem.classList.add(this.selectClasses.classSelectDisabled);
      this.getSelectElement(
        selectItem,
        this.selectClasses.classSelectTitle
      ).selectElement.disabled = true;
    } else {
      selectItem.classList.remove(this.selectClasses.classSelectDisabled);
      this.getSelectElement(
        selectItem,
        this.selectClasses.classSelectTitle
      ).selectElement.disabled = false;
    }
  }
  // Обробник пошуку за елементами списку
  searchActions(selectItem) {
    const selectInput = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectInput
    ).selectElement;
    const selectOptions = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptions
    ).selectElement;
    selectInput.addEventListener("input", () => {
      const inputValue = selectInput.value.toLowerCase();
      const selectOptionsItems = selectOptions.querySelectorAll(
        `.${this.selectClasses.classSelectOption}`
      );
      selectOptionsItems.forEach((item) => {
        const itemText = item.textContent.toLowerCase();
        item.hidden = !itemText.includes(inputValue);
      });
      if (selectOptions.hidden) {
        this.selectAction(selectItem);
      }
    });
  }
  // Коллбек функція
  selectCallback(selectItem, originalSelect) {
    document.dispatchEvent(
      new CustomEvent("selectCallback", {
        detail: {
          select: originalSelect
        }
      })
    );
  }
}
document.querySelector("select[data-fls-select]") ? window.addEventListener(
  "load",
  () => window.flsSelect = new SelectConstructor({})
) : null;
function spollers() {
  const spollersArray = document.querySelectorAll("[data-fls-spollers]");
  if (spollersArray.length > 0) {
    let initSpollers = function(spollersArray2, matchMedia = false) {
      spollersArray2.forEach((spollersBlock) => {
        spollersBlock = matchMedia ? spollersBlock.item : spollersBlock;
        if (matchMedia.matches || !matchMedia) {
          spollersBlock.classList.add("--spoller-init");
          initSpollerBody(spollersBlock);
        } else {
          spollersBlock.classList.remove("--spoller-init");
          initSpollerBody(spollersBlock, false);
        }
      });
    }, initSpollerBody = function(spollersBlock, hideSpollerBody = true) {
      let spollerItems = spollersBlock.querySelectorAll("details");
      if (spollerItems.length) {
        spollerItems.forEach((spollerItem) => {
          let spollerTitle = spollerItem.querySelector("summary");
          if (hideSpollerBody) {
            spollerTitle.removeAttribute("tabindex");
            if (!spollerItem.hasAttribute("data-fls-spollers-open")) {
              spollerItem.open = false;
              spollerTitle.nextElementSibling.hidden = true;
            } else {
              spollerTitle.classList.add("--spoller-active");
              spollerItem.open = true;
            }
          } else {
            spollerTitle.setAttribute("tabindex", "-1");
            spollerTitle.classList.remove("--spoller-active");
            spollerItem.open = true;
            spollerTitle.nextElementSibling.hidden = false;
          }
        });
      }
    }, setSpollerAction = function(e) {
      const el = e.target;
      if (el.closest("summary") && el.closest("[data-fls-spollers]")) {
        e.preventDefault();
        if (el.closest("[data-fls-spollers]").classList.contains("--spoller-init")) {
          const spollerTitle = el.closest("summary");
          const spollerBlock = spollerTitle.closest("details");
          const spollersBlock = spollerTitle.closest("[data-fls-spollers]");
          const oneSpoller = spollersBlock.hasAttribute(
            "data-fls-spollers-one"
          );
          const scrollSpoller = spollerBlock.hasAttribute(
            "data-fls-spollers-scroll"
          );
          const spollerSpeed = spollersBlock.dataset.flsSpollersSpeed ? parseInt(spollersBlock.dataset.flsSpollersSpeed) : 500;
          if (!spollersBlock.querySelectorAll(".--slide").length) {
            if (oneSpoller && !spollerBlock.open) {
              hideSpollersBody(spollersBlock);
            }
            !spollerBlock.open ? spollerBlock.open = true : setTimeout(() => {
              spollerBlock.open = false;
            }, spollerSpeed);
            spollerTitle.classList.toggle("--spoller-active");
            slideToggle(spollerTitle.nextElementSibling, spollerSpeed);
            if (scrollSpoller && spollerTitle.classList.contains("--spoller-active")) {
              const scrollSpollerValue = spollerBlock.dataset.flsSpollersScroll;
              const scrollSpollerOffset = +scrollSpollerValue ? +scrollSpollerValue : 0;
              const scrollSpollerNoHeader = spollerBlock.hasAttribute(
                "data-fls-spollers-scroll-noheader"
              ) ? document.querySelector(".header").offsetHeight : 0;
              window.scrollTo({
                top: spollerBlock.offsetTop - (scrollSpollerOffset + scrollSpollerNoHeader),
                behavior: "smooth"
              });
            }
          }
        }
      }
      if (!el.closest("[data-fls-spollers]")) {
        const spollersClose = document.querySelectorAll(
          "[data-fls-spollers-close]"
        );
        if (spollersClose.length) {
          spollersClose.forEach((spollerClose) => {
            const spollersBlock = spollerClose.closest("[data-fls-spollers]");
            const spollerCloseBlock = spollerClose.parentNode;
            if (spollersBlock.classList.contains("--spoller-init")) {
              const spollerSpeed = spollersBlock.dataset.flsSpollersSpeed ? parseInt(spollersBlock.dataset.flsSpollersSpeed) : 500;
              spollerClose.classList.remove("--spoller-active");
              slideUp(spollerClose.nextElementSibling, spollerSpeed);
              setTimeout(() => {
                spollerCloseBlock.open = false;
              }, spollerSpeed);
            }
          });
        }
      }
    }, hideSpollersBody = function(spollersBlock) {
      const spollerActiveBlock = spollersBlock.querySelector("details[open]");
      if (spollerActiveBlock && !spollersBlock.querySelectorAll(".--slide").length) {
        const spollerActiveTitle = spollerActiveBlock.querySelector("summary");
        const spollerSpeed = spollersBlock.dataset.flsSpollersSpeed ? parseInt(spollersBlock.dataset.flsSpollersSpeed) : 500;
        spollerActiveTitle.classList.remove("--spoller-active");
        slideUp(spollerActiveTitle.nextElementSibling, spollerSpeed);
        setTimeout(() => {
          spollerActiveBlock.open = false;
        }, spollerSpeed);
      }
    };
    document.addEventListener("click", setSpollerAction);
    const spollersRegular = Array.from(spollersArray).filter(
      function(item, index, self) {
        return !item.dataset.flsSpollers.split(",")[0];
      }
    );
    if (spollersRegular.length) {
      initSpollers(spollersRegular);
    }
    let mdQueriesArray = dataMediaQueries(spollersArray, "flsSpollers");
    if (mdQueriesArray && mdQueriesArray.length) {
      mdQueriesArray.forEach((mdQueriesItem) => {
        mdQueriesItem.matchMedia.addEventListener("change", function() {
          initSpollers(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
        });
        initSpollers(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
      });
    }
  }
}
window.addEventListener("load", spollers);
const recipes = /* @__PURE__ */ JSON.parse('[{"id":"recipe-1","title":"Mediterranean Chickpea Salad","image":"assets/img/mediterranean-chickpea-salad-large.webp","shortDescription":"This Mediterranean chickpea salad is fresh, tangy, and packed with flavor.","category":"Vegetarian","servings":6,"prepTime":15,"cookTime":15,"ingredients":["2 (15-ounce) cans chickpeas, drained and rinsed","1 pint cherry or grape tomatoes, halved","1 English cucumber, diced","1 green bell pepper, diced","1 small red onion, thinly sliced","1/2 cup kalamata olives, sliced","1/2 cup crumbled feta cheese","2 tablespoons fresh basil, chopped","2 tablespoons fresh mint, chopped","3 tablespoons olive oil","2 tablespoons lemon juice","2 tablespoons white wine vinegar","2 tablespoons honey","1/4 teaspoon salt","1/4 teaspoon black pepper"],"ingredientTags":["chickpeas","tomato","cucumber","bell pepper","red onion","olives","feta","basil","mint","olive oil","lemon","vinegar","honey"],"steps":["Drain and rinse chickpeas, then prepare and chop all vegetables.","In a large bowl, combine chickpeas, tomatoes, cucumber, bell pepper, red onion, olives, feta, basil, and mint.","In a small bowl, whisk together olive oil, lemon juice, white wine vinegar, honey, salt, and black pepper to make the dressing.","Pour the dressing over the salad and toss gently to combine.","Serve immediately or refrigerate for 30 minutes to allow flavors to meld."],"video":"https://www.youtube.com/embed/PrJH8QFmtFE"},{"id":"recipe-2","title":"Avocado & Tomato Wholegrain Toast","image":"assets/img/avocado-tomato-wholegrain-toast-large.webp","shortDescription":"Creamy avocado and juicy tomatoes layered on crunchy wholegrain toast, finished with olive oil and herbs!","category":"Vegetarian","servings":2,"prepTime":10,"cookTime":5,"ingredients":["2 slices wholegrain bread, toasted","1/4 cup cottage cheese","1 ripe avocado, sliced","1 medium tomato, sliced","1 teaspoon olive oil","Salt to taste","Freshly ground black pepper to taste"],"ingredientTags":["bread","avocado","tomato","cottage cheese","olive oil","salt","pepper"],"steps":["Toast the wholegrain bread until golden and crisp.","Spread cottage cheese evenly over each slice.","Slice avocado and tomato, then layer them on top of the toast.","Drizzle lightly with olive oil.","Season with salt and freshly ground black pepper.","Serve immediately while warm and crisp."],"video":"https://www.youtube.com/embed/dP6btliLGy4"},{"id":"recipe-3","title":"One-Pan Lemon Garlic Salmon with Asparagus","image":"assets/img/salmon-asparagus-large.webp","shortDescription":"Juicy salmon fillets roasted with asparagus, lemon, and garlic in one pan for a quick, healthy dinner.","category":"Pescatarian","servings":4,"prepTime":10,"cookTime":20,"ingredients":["4 salmon fillets","1 bunch asparagus, trimmed","2 tablespoons olive oil","2 cloves garlic, minced","1 lemon, sliced","Salt to taste","Black pepper to taste"],"ingredientTags":["salmon","asparagus","olive oil","garlic","lemon","salt","pepper"],"steps":["Preheat oven to 400°F (200°C).","Place salmon and asparagus on a baking sheet.","Drizzle with olive oil, sprinkle garlic, salt, and pepper.","Top salmon with lemon slices.","Roast for 18-20 minutes until salmon is cooked through.","Serve immediately."],"video":"https://www.youtube.com//embed/Kdq3khk_8n0"},{"id":"recipe-4","title":"Quinoa Veggie Power Bowl","image":"assets/img/quinoa-veggie-bowl-large.webp","shortDescription":"A nourishing bowl packed with quinoa, roasted vegetables, and a tangy tahini dressing.","category":"Vegan","servings":2,"prepTime":15,"cookTime":25,"ingredients":["1 cup cooked quinoa","1 cup roasted sweet potatoes","1 cup roasted broccoli","1/2 cup chickpeas","2 tablespoons tahini","1 tablespoon lemon juice","1 tablespoon olive oil","Salt and pepper to taste"],"ingredientTags":["quinoa","sweet potato","broccoli","chickpeas","tahini","lemon","olive oil"],"steps":["Cook quinoa according to package instructions.","Roast sweet potatoes and broccoli until tender.","Arrange quinoa, roasted veggies, and chickpeas in a bowl.","Whisk tahini, lemon juice, olive oil, salt, and pepper for dressing.","Drizzle dressing over the bowl and serve."],"video":"https://www.youtube.com/embed/uK4LibynqSk"},{"id":"recipe-5","title":"Sweet Potato Black Bean Tacos","image":"assets/img/sweet-potato-tacos-large.webp","shortDescription":"Flavorful tacos filled with roasted sweet potatoes, black beans, and topped with avocado and lime.","category":"Vegan","servings":4,"prepTime":15,"cookTime":25,"ingredients":["2 medium sweet potatoes, diced","1 can black beans, rinsed","1 tablespoon olive oil","1 teaspoon cumin","1 teaspoon chili powder","Salt to taste","8 corn tortillas","1 avocado, sliced","1 lime, cut into wedges"],"ingredientTags":["sweet potato","black beans","tortilla","avocado","lime","cumin","chili powder"],"steps":["Preheat oven to 400°F (200°C).","Toss sweet potatoes with olive oil, cumin, chili powder, and salt.","Roast for 20–25 minutes until tender.","Warm tortillas and fill with sweet potatoes and black beans.","Top with avocado slices and lime juice.","Serve immediately."],"video":"https://www.youtube.com/embed/W-VXtOl5KI4"},{"id":"recipe-6","title":"Greek Yogurt Berry Parfait","image":"assets/img/greek-yogurt-large.webp","shortDescription":"Layers of creamy Greek yogurt, fresh berries, and crunchy granola make a perfect breakfast or snack.","category":"Vegetarian","servings":2,"prepTime":10,"cookTime":0,"ingredients":["2 cups Greek yogurt","1 cup mixed berries","1/2 cup granola","1 tablespoon honey"],"ingredientTags":["yogurt","berries","granola","honey"],"steps":["Spoon Greek yogurt into serving glasses.","Layer with berries and granola.","Drizzle with honey.","Repeat layers and serve immediately."],"video":"https://www.youtube.com/embed/545Z4Py8q54"},{"id":"recipe-7","title":"Lentil & Spinach Soup","image":"assets/img/lentil-soup-large.webp","shortDescription":"Hearty lentil soup with fresh spinach, carrots, and spices — comforting and nutritious.","category":"Vegan","servings":6,"prepTime":15,"cookTime":40,"ingredients":["1 cup dried lentils","1 onion, diced","2 carrots, diced","2 cloves garlic, minced","6 cups vegetable broth","2 cups fresh spinach","1 tablespoon olive oil","1 teaspoon cumin","Salt and pepper to taste"],"ingredientTags":["lentils","spinach","carrots","onion","garlic","broth","olive oil","cumin"],"steps":["Heat olive oil in a pot and sauté onion, carrots, and garlic.","Add lentils, broth, cumin, salt, and pepper.","Simmer for 30-35 minutes until lentils are tender.","Stir in spinach and cook for 5 minutes.","Serve hot."],"video":"https://www.youtube.com/embed/ERWULxWLSno"},{"id":"recipe-8","title":"Banana Oat Pancakes","image":"assets/img/banana-pancakes-large.webp","shortDescription":"Fluffy pancakes made with bananas and oats.","category":"Vegetarian","servings":4,"prepTime":10,"cookTime":15,"ingredients":["2 ripe bananas","1 cup rolled oats","2 eggs","1/2 cup milk","1 teaspoon baking powder","1/2 teaspoon cinnamon","Pinch of salt"],"ingredientTags":["banana","oats","eggs","milk","baking powder","cinnamon","salt"],"steps":["Blend bananas, oats, eggs, milk, baking powder, cinnamon, and salt until smooth.","Heat a non-stick pan over medium heat.","Pour batter to form pancakes and cook until bubbles form.","Flip and cook until golden brown.","Serve warm with honey or fruit."],"video":"https://www.youtube.com/embed/we2iLq-k0UY"},{"id":"recipe-9","title":"Black Bean Soup","image":"assets/img/black-bean-soup.webp","shortDescription":"A hearty, healthy black bean soup simmered with ham hock, sweet potato, and warm spices.","category":"Soup","servings":8,"prepTime":20,"cookTime":105,"ingredients":["1 pound dried black beans (about 2 cups), rinsed and soaked","1 pound smoked ham hock or shank","2 bay leaves","5 cups water","1/8 teaspoon baking soda","1/2 teaspoon salt","4 tablespoons extra virgin olive oil","1 large yellow onion, finely chopped","1 medium sweet potato, chopped into 1/2-inch pieces (or 2 large carrots)","1 carrot, finely chopped","1 celery rib, finely chopped","4 garlic cloves, minced","1 tablespoon ground cumin","2 teaspoons chili powder","2 cups chicken stock","1 tablespoon molasses","1 red bell pepper, roughly chopped","3-4 tablespoons lime juice","Salt and black pepper to taste"],"ingredientTags":["black beans","ham hock","onion","sweet potato","carrot","celery","garlic","cumin","chili powder","chicken stock","molasses","bell pepper","lime"],"steps":["Place beans and ham hock in a large pot with water, bay leaves, baking soda, and salt. Bring to a boil, then simmer for 75–90 minutes until beans are tender. Remove bay leaves.","Remove ham hock, cut meat into bite-sized pieces, and set aside.","In another pot, heat olive oil. Sauté onion, celery, carrot, sweet potato, and salt until softened and lightly browned (10–15 minutes).","Add garlic, cumin, and chili powder. Cook for 2 minutes, stirring constantly.","Add beans with their liquid, chicken stock, molasses, and bell pepper. Simmer for 20–30 minutes.","Purée about one-third of the soup with an immersion blender (or blend 3 cups separately and return to pot).","Stir in ham pieces and lime juice. Adjust seasoning with salt and pepper.","Serve hot, garnished with cilantro, avocado, and sour cream if desired."],"video":"https://www.youtube.com/embed/B4aRaW-Wg3k"},{"id":"recipe-10","title":"Chicken Parmesan","image":"assets/img/chicken-parmesan.webp","shortDescription":"Crispy breaded chicken cutlets smothered in tomato sauce!","category":"Main Course","servings":4,"prepTime":10,"cookTime":40,"ingredients":["1/2 large yellow onion, grated (about 3/4 cup)","1/4 cup extra virgin olive oil (for sauce)","2 garlic cloves, minced","1 (28-ounce) can crushed tomatoes","1 teaspoon dried oregano","Pinch red pepper flakes","Pinch sugar","4 chicken breast cutlets (1 1/4 to 1 1/2 pounds)","Salt to taste","2 large eggs","1 cup breadcrumbs (panko or homemade)","1 cup freshly grated Parmesan cheese","1/4 cup olive oil (for frying)","2 tablespoons fresh basil leaves, thinly sliced","8 ounces mozzarella cheese, sliced","Cooked spaghetti or sub rolls, for serving"],"ingredientTags":["chicken","onion","garlic","tomatoes","oregano","breadcrumbs","parmesan","mozzarella","basil","olive oil"],"steps":["Heat olive oil in a saucepan. Add grated onion and sauté for 2–3 minutes. Add garlic and cook until fragrant.","Add crushed tomatoes, oregano, red pepper flakes, and sugar. Simmer uncovered for 10–12 minutes.","Preheat oven to 400°F (200°C).","Pound chicken cutlets to 1/4–1/2 inch thickness. Season with salt.","Mix breadcrumbs with 1/2 cup Parmesan and a pinch of salt. Whisk eggs in a separate bowl.","Dip chicken cutlets in eggs, then coat with breadcrumb mixture.","Heat olive oil in a skillet. Fry cutlets until golden brown, 3-4 minutes per side.","Spread tomato sauce in a baking dish. Place cutlets on top, spoon sauce over each, sprinkle basil, then top with mozzarella and remaining Parmesan.","Bake 10–12 minutes until cheese is bubbly and chicken reaches 165°F (74°C).","Serve hot with pasta or in a sandwich roll."],"video":"https://www.youtube.com/embed/KVpcThgdIVw"},{"id":"recipe-11","title":"Snickerdoodles","image":"assets/img/snickerdoodles.webp","shortDescription":"Classic snickerdoodle cookies with a soft, chewy center and a cinnamon-sugar coating!","category":"Dessert","servings":36,"prepTime":15,"cookTime":10,"ingredients":["1 cup unsalted butter, softened","1 1/2 cups granulated sugar","2 large eggs","2 3/4 cups all-purpose flour","2 teaspoons cream of tartar","1 teaspoon baking soda","1/4 teaspoon salt","2 tablespoons granulated sugar (for coating)","2 teaspoons ground cinnamon (for coating)"],"ingredientTags":["butter","sugar","eggs","flour","cream of tartar","baking soda","salt","cinnamon"],"steps":["Preheat oven to 400°F (200°C).","Cream butter and sugar together until light and fluffy.","Beat in eggs one at a time.","In a separate bowl, whisk flour, cream of tartar, baking soda, and salt.","Gradually mix dry ingredients into wet until combined.","In a small bowl, mix 2 tablespoons sugar with 2 teaspoons cinnamon.","Shape dough into 1-inch balls and roll in cinnamon-sugar mixture.","Place on baking sheet lined with parchment paper.","Bake for 8-10 minutes until cookies are set but still soft in the center.","Cool on wire racks and enjoy."],"video":"https://www.youtube.com/embed/JBDTsWcR1Ic"},{"id":"recipe-12","title":"Panna Cotta with Summer Berries","image":"assets/img/panna-cotta-berries.webp","shortDescription":"Silky smooth Italian panna cotta topped with fresh summer berries.","category":"Dessert","servings":6,"prepTime":15,"cookTime":10,"ingredients":["2 cups heavy cream","1 cup whole milk","1/2 cup granulated sugar","1 tablespoon vanilla extract","2 1/4 teaspoons powdered gelatin (1 packet)","3 tablespoons cold water","2 cups mixed summer berries (strawberries, raspberries, blueberries, blackberries)","2 tablespoons sugar (for berries)","1 tablespoon lemon juice"],"ingredientTags":["cream","milk","sugar","vanilla","gelatin","berries","lemon"],"steps":["Sprinkle gelatin over cold water in a small bowl and let stand for 5 minutes to bloom.","In a saucepan, heat cream, milk, and sugar over medium heat until sugar dissolves and mixture is hot but not boiling.","Remove from heat, stir in vanilla extract, then add bloomed gelatin and whisk until fully dissolved.","Pour mixture into ramekins or glasses. Chill in refrigerator for at least 4 hours until set.","Meanwhile, toss berries with sugar and lemon juice. Let sit for 15 minutes to macerate.","Top panna cotta with berries before serving."],"video":"https://www.youtube.com/embed/9ZGdvpjSo6s"}]');
const staticRecipes = {
  recipes
};
let recipesCache = [];
const RECIPES_PER_PAGE = 6;
let currentPage = 1;
async function loadRecipes() {
  try {
    const res = await fetch("/api/recipes");
    if (!res.ok) throw new Error("API not available");
    recipesCache = await res.json();
    applyFilters();
  } catch (err) {
    console.warn("API недоступне, використовуємо статичний JSON:", err.message);
    recipesCache = staticRecipes.recipes;
    applyFilters();
  }
}
function renderCards(recipes2) {
  const grid = document.getElementById("recipes-grid");
  if (!grid) return;
  if (recipes2.length === 0) {
    grid.innerHTML = "<p>No results found for the given filters</p>";
    return;
  }
  grid.innerHTML = recipes2.map(
    (recipe) => `
      <div class="recipe-card" data-id="${recipe.id}">
        <img
          src="${recipe.image}"
          alt="${recipe.title} dish"
          class="recipe-card__image"
          width="360"
          height="300"
          loading="lazy"
        >

        <div class="recipe-card__body">
          <h3 class="recipe-card__title">${recipe.title}</h3>

          <p class="recipe-card__desc">
            ${recipe.shortDescription || ""}
          </p>

          <div class="recipe-card__meta">
            <span class="recipe-card__servings">
              Servings: ${recipe.servings}
            </span>

            <span class="recipe-card__prep">
              Prep: ${recipe.prepTime} mins
            </span>

            <span class="recipe-card__cook">
              Cook: ${recipe.cookTime} mins
            </span>
          </div>

          <button
            data-fls-button
            class="button recipe-card__button"
            aria-label="View recipe: ${recipe.title}"
          >
            View Recipe
          </button>
        </div>
      </div>
    `
  ).join("");
  grid.querySelectorAll(".recipe-card").forEach((card) => {
    card.addEventListener("click", () => {
      openRecipe(card.dataset.id);
    });
  });
}
function renderPagination(totalItems) {
  const container = document.getElementById("recipes-pagination");
  if (!container) return;
  const totalPages = Math.ceil(totalItems / RECIPES_PER_PAGE);
  if (totalPages <= 1) {
    container.innerHTML = "";
    return;
  }
  let html = "";
  html += `
    <button type="button"
      class="pagination__btn"
      data-page="1"
      aria-label="First page"
      ${currentPage === 1 ? "disabled" : ""}
    >
      «
    </button>
  `;
  html += `
    <button type="button"
      class="pagination__btn"
      data-page="${currentPage - 1}"
      aria-label="Previous page"
      ${currentPage === 1 ? "disabled" : ""}
    >
      ‹
    </button>
  `;
  const pages = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    if (currentPage <= 3) {
      pages.push(1, 2, 3, "...", totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        totalPages
      );
    }
  }
  pages.forEach((page) => {
    if (page === "...") {
      html += `<span class="pagination__dots" aria-hidden="true">...</span>`;
      return;
    }
    html += `
      <button  type="button"
        class="pagination__btn ${currentPage === page ? "is-active" : ""}"
        data-page="${page}"
        aria-label="Page ${page}"
        ${currentPage === page ? 'aria-current="page"' : ""}
      >
        ${page}
      </button>
    `;
  });
  html += `
    <button type="button"
      class="pagination__btn"
      data-page="${currentPage + 1}"
      aria-label="Next page"
      ${currentPage === totalPages ? "disabled" : ""}
    >
      ›
    </button>
  `;
  html += `
    <button type="button"
      class="pagination__btn"
      data-page="${totalPages}"
      aria-label="Last page"
      ${currentPage === totalPages ? "disabled" : ""}
    >
      »
    </button>
  `;
  container.innerHTML = html;
  container.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPage = Number(btn.dataset.page);
      applyFilters(false);
    });
  });
}
function openRecipe(id) {
  const recipe = recipesCache.find((r) => r.id === id);
  if (!recipe) return;
  const body = document.getElementById("recipe-modal-body");
  body.innerHTML = `
    <h2 data-fls-title class="recipe-modal__title">
      ${recipe.title}
    </h2>

    <div class="recipe-modal__meta">
      <span>Servings: ${recipe.servings}</span>
      <span>Prep: ${recipe.prepTime} mins</span>
      <span>Cook: ${recipe.cookTime} mins</span>
    </div>

    <div class="recipe-modal__top">

      ${recipe.video ? `
        <div class="recipe-modal__video">
          <iframe
            src="${recipe.video}"
            title="${recipe.title}"
            loading="lazy"
            allowfullscreen
          ></iframe>
        </div>
      ` : ""}

      <div class="recipe-modal__ing">
        <h4>Ingredients:</h4>

        <ul class="recipe-modal__ingredients">
          ${recipe.ingredients.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    </div>

    <h4>Instructions:</h4>

    <ul class="recipe-modal__steps">
      ${recipe.steps.map((step) => `<li>${step}</li>`).join("")}
    </ul>
  `;
  document.getElementById("recipe-modal").classList.add("is-open");
  document.body.classList.add("no-scroll");
}
function closeModal() {
  document.getElementById("recipe-modal").classList.remove("is-open");
  document.body.classList.remove("no-scroll");
  const iframe = document.querySelector("#recipe-modal-body iframe");
  if (iframe) {
    iframe.src = "";
  }
}
function getActiveFilters() {
  const filters = {};
  document.querySelectorAll("[data-filter]").forEach((el) => {
    const key = el.dataset.filter;
    const type = el.dataset.filterType || "exact";
    let value;
    if (el.type === "checkbox" || el.type === "radio") {
      if (!el.checked) return;
      value = el.value;
    } else {
      value = el.value;
    }
    if (value === "" || value === void 0 || value === null) {
      return;
    }
    if (!filters[key]) {
      filters[key] = {
        type,
        values: []
      };
    }
    filters[key].values.push(value);
  });
  return filters;
}
function recipeMatchesFilters(recipe, filters) {
  for (const [key, { type, values }] of Object.entries(filters)) {
    const recipeValue = recipe[key];
    switch (type) {
      case "max": {
        const maxAllowed = Math.min(...values.map(Number));
        if (Number(recipeValue) > maxAllowed) {
          return false;
        }
        break;
      }
      case "min": {
        const minAllowed = Math.max(...values.map(Number));
        if (Number(recipeValue) < minAllowed) {
          return false;
        }
        break;
      }
      case "includes-all": {
        const arr = Array.isArray(recipeValue) ? recipeValue.map((v) => String(v).toLowerCase()) : [];
        if (!values.every((v) => arr.includes(String(v).toLowerCase()))) {
          return false;
        }
        break;
      }
      case "includes-any": {
        const arr = Array.isArray(recipeValue) ? recipeValue.map((v) => String(v).toLowerCase()) : [];
        if (!values.some((v) => arr.includes(String(v).toLowerCase()))) {
          return false;
        }
        break;
      }
      default: {
        if (!values.includes(String(recipeValue))) {
          return false;
        }
      }
    }
  }
  return true;
}
function applyFilters(resetPage = true) {
  const filters = getActiveFilters();
  const searchInput = document.querySelector("[data-search]");
  const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : "";
  let filtered = recipesCache.filter(
    (recipe) => recipeMatchesFilters(recipe, filters)
  );
  if (searchTerm) {
    filtered = filtered.filter((recipe) => {
      const inTitle = recipe.title.toLowerCase().includes(searchTerm);
      const inDesc = (recipe.shortDescription || "").toLowerCase().includes(searchTerm);
      const inIngredients = (recipe.ingredientTags || []).some(
        (tag) => tag.toLowerCase().includes(searchTerm)
      );
      return inTitle || inDesc || inIngredients;
    });
  }
  if (resetPage) {
    currentPage = 1;
  }
  const start = (currentPage - 1) * RECIPES_PER_PAGE;
  const end = start + RECIPES_PER_PAGE;
  const paginatedRecipes = filtered.slice(start, end);
  renderCards(paginatedRecipes);
  renderPagination(filtered.length);
}
function clearFilters() {
  document.querySelectorAll("[data-filter]").forEach((el) => {
    if (el.type === "checkbox" || el.type === "radio") {
      el.checked = false;
    } else if (el.tagName === "SELECT") {
      el.selectedIndex = 0;
      try {
        if (window.flsSelect) {
          window.flsSelect.selectBuild(el);
        }
      } catch (err) {
        console.error("Помилка при оновленні select:", el, err);
      }
    } else {
      el.value = "";
    }
  });
  const searchInput = document.querySelector("[data-search]");
  if (searchInput) {
    searchInput.value = "";
  }
  applyFilters();
}
document.addEventListener("DOMContentLoaded", () => {
  loadRecipes();
  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.matches("[data-filter], [data-search]")) {
      applyFilters();
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-filter]")) {
      applyFilters();
    }
  });
  document.addEventListener("selectCallback", (e) => {
    if (e.detail.select.matches("[data-filter]")) {
      applyFilters();
    }
  });
  document.querySelectorAll("[data-filter-clear]").forEach((btn) => {
    btn.addEventListener("click", clearFilters);
  });
});
