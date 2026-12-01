// Garden Gnome Software - Skin
// Pano2VR 7.1.2/20913
// Filename: arraias.ggsk
// Generated 2026-01-06T09:29:16

function pano2vrSkin(player,base) {
	player.addVariable('vis_thumbnails', 2, false, { ignoreInState: 0  });
	player.addVariable('vis_phone_nodes', 2, false, { ignoreInState: 0  });
	player.addVariable('has_categories', 2, true, { ignoreInState: 0  });
	player.addVariable('categories_cloner_hasUp', 2, true, { ignoreInState: 0  });
	player.addVariable('categories_cloner_hasDown', 2, true, { ignoreInState: 0  });
	player.addVariable('resp_phone', 2, false, { ignoreInState: 1  });
	player.addVariable('opt_3d_preview', 2, true, { ignoreInState: 1  });
	var me=this;
	var skin=this;
	var flag=false;
	var hotspotTemplates={};
	var skinKeyPressedKey = 0;
	var skinKeyPressedText = '';
	this.player=player;
	player.setApiVersion(7);
	this.player.skinObj=this;
	this.divSkin=player.divSkin;
	this.ggUserdata=player.userdata;
	this.lastSize={ w: -1,h: -1 };
	var basePath="";
	var cssPrefix="";
	// auto detect base path
	if (base=='?') {
		var scripts = document.getElementsByTagName('script');
		for(var i=0;i<scripts.length;i++) {
			var src=scripts[i].src;
			if (src.indexOf('skin.js')>=0) {
				var p=src.lastIndexOf('/');
				if (p>=0) {
					basePath=src.substr(0,p+1);
				}
			}
		}
	} else
	if (base) {
		basePath=base;
	}
	this.elementMouseDown={};
	this.elementMouseOver={};
	var i;
	var hs,el,els,elo,ela,elHorScrollFg,elHorScrollBg,elVertScrollFg,elVertScrollBg,elCornerBg;
	var prefixes='Webkit,Moz,O,ms,Ms'.split(',');
	for(var i=0;i<prefixes.length;i++) {
		if (typeof document.body.style[prefixes[i] + 'Transform'] !== 'undefined') {
			cssPrefix='-' + prefixes[i].toLowerCase() + '-';
		}
	}
	
	player.setMargins(0,0,0,0);
	
	this.updateSize=function(startElement) {
		var stack=[];
		stack.push(startElement);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdatePosition) {
				e.ggUpdatePosition();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	
	player.addListener('changenode', function() { me.ggUserdata=player.userdata; });
	
	var parameterToTransform=function(p) {
		return p.def + 'translate(' + p.rx + 'px,' + p.ry + 'px) rotate(' + p.a + 'deg) scale(' + p.sx + ',' + p.sy + ')';
	}
	
	this.findElements=function(id,regex) {
		var r=[];
		var stack=[];
		var pat=new RegExp(id,'');
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (regex) {
				if (pat.test(e.ggId)) r.push(e);
			} else {
				if (e.ggId==id) r.push(e);
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
		return r;
	}
	
	this._=function(text, params) {
		return player._(text, params);
	}
	
	this.languageChanged=function() {
		var stack=[];
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdateText) {
				e.ggUpdateText();
			}
			if (e.ggUpdateAria) {
				e.ggUpdateAria();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	player.addListener('sizechanged', function () { me.updateSize(me.divSkin);});
	player.addListener('languagechanged', this.languageChanged);
	
	this.addSkin=function() {
		var hs='';
		this.ggCurrentTime=new Date().getTime();
		me._variable_resp_phone = {};
		me._variable_resp_phone.ggCurrentLogicState = -1;
		me._variable_resp_phone.logicBlock = function() {
			var newLogicState_resp_phone;
			if (
				((player.getViewerSize(true).width <= 1024))
			)
			{
				newLogicState_resp_phone = 0;
			}
			else {
				newLogicState_resp_phone = -1;
			}
			if (me._variable_resp_phone.ggCurrentLogicState != newLogicState_resp_phone) {
				me._variable_resp_phone.ggCurrentLogicState = newLogicState_resp_phone;
				if (me._variable_resp_phone.ggCurrentLogicState == 0) {
					player.setVariableValue('resp_phone', true);
				}
				else {
					player.setVariableValue('resp_phone', false);
				}
			}
		}
		el=me._image_6=document.createElement('div');
		els=me._image_6__img=document.createElement('img');
		els.className='ggskin ggskin_image_6';
		hs=basePath + 'images/image_6.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 6";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 10px;';
		hs+='cursor : pointer;';
		hs+='height : 54px;';
		hs+='opacity : 0.29999;';
		hs+='position : absolute;';
		hs+='right : 68px;';
		hs+='visibility : inherit;';
		hs+='width : 54px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_6.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._image_6.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((me.ggUserdata.tags.indexOf("escola") != -1)) || 
				((me.ggUserdata.tags.indexOf("estadio") != -1)) || 
				((me.ggUserdata.tags.indexOf("praca_matriz") != -1)) || 
				((me.ggUserdata.tags.indexOf("restaurante") != -1))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._image_6.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._image_6.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._image_6.style.transition='opacity 0s';
				if (me._image_6.ggCurrentLogicStateAlpha == 0) {
					me._image_6.style.visibility=me._image_6.ggVisible?'inherit':'hidden';
					me._image_6.style.opacity=1;
				}
				else {
					me._image_6.style.visibility=me._image_6.ggVisible?'inherit':'hidden';
					me._image_6.style.opacity=0.29999;
				}
			}
		}
		me._image_6.logicBlock_alpha();
		me._image_6.onclick=function (e) {
			var flag=me._fotos.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				me._fotos.style.transition='none';
			} else {
				me._fotos.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				me._fotos.style.opacity='0';
				me._fotos.style.visibility='hidden';
			} else {
				me._fotos.style.opacity='1';
				me._fotos.style.visibility=me._fotos.ggVisible?'inherit':'hidden';
			}
			me._fotos.ggOpacitiyActive=!flag;
		}
		me._image_6.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._image_6);
		el=me._bt_insta=document.createElement('div');
		els=me._bt_insta__img=document.createElement('img');
		els.className='ggskin ggskin_bt_insta';
		hs=basePath + 'images/bt_insta.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="bt_insta";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 10px;';
		hs+='height : 54px;';
		hs+='left : 10px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 54px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bt_insta.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._bt_insta.onclick=function (e) {
			player.openUrl("https:\/\/www.instagram.com\/prefeituradearraias\/","");
		}
		me._bt_insta.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._bt_insta);
		el=me._bt_site=document.createElement('div');
		els=me._bt_site__img=document.createElement('img');
		els.className='ggskin ggskin_bt_site';
		hs=basePath + 'images/bt_site.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="bt_site";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 10px;';
		hs+='cursor : pointer;';
		hs+='height : 54px;';
		hs+='left : 70px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 54px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bt_site.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._bt_site.onclick=function (e) {
			player.openUrl("https:\/\/www.arraias.to.gov.br\/secretarias","");
		}
		me._bt_site.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._bt_site);
		el=me._bt_info=document.createElement('div');
		els=me._bt_info__img=document.createElement('img');
		els.className='ggskin ggskin_bt_info';
		hs=basePath + 'images/bt_info.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="bt_info";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 10px;';
		hs+='cursor : pointer;';
		hs+='height : 54px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 54px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bt_info.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._bt_info.onclick=function (e) {
			var flag=me._container_intro.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				me._container_intro.style.transition='none';
			} else {
				me._container_intro.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				me._container_intro.style.opacity='0';
				me._container_intro.style.visibility='hidden';
			} else {
				me._container_intro.style.opacity='1';
				me._container_intro.style.visibility=me._container_intro.ggVisible?'inherit':'hidden';
			}
			me._container_intro.ggOpacitiyActive=!flag;
				player.playSound("Loc_01","1");
		}
		me._bt_info.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._bt_info);
		el=me._svg_2=document.createElement('div');
		els=me._svg_2__img=document.createElement('img');
		els.className='ggskin ggskin_svg_2';
		hs=basePath + 'images/svg_2.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_button';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg 2";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_button ";
		el.ggType='button';
		hs ='';
		hs+='height : 51px;';
		hs+='left : 10px;';
		hs+='position : absolute;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 203px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_2.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._svg_2.ggUpdatePosition=function (useTransition) {
		}
		el=me._rectangle_3=document.createElement('div');
		el.ggId="Rectangle 3";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ff6600;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 100px;';
		hs+='cursor : pointer;';
		hs+='height : 23px;';
		hs+='left : 1px;';
		hs+='opacity : 0.5;';
		hs+='position : absolute;';
		hs+='top : 60px;';
		hs+='visibility : inherit;';
		hs+='width : 209px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._rectangle_3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._rectangle_3.onclick=function (e) {
			var flag=me._menu.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				me._menu.style.transition='none';
			} else {
				me._menu.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				me._menu.style.opacity='0';
				me._menu.style.visibility='hidden';
			} else {
				me._menu.style.opacity='1';
				me._menu.style.visibility=me._menu.ggVisible?'inherit':'hidden';
			}
			me._menu.ggOpacitiyActive=!flag;
			var flag=me._menu.ggPositonActive;
			if (player.transitionsDisabled) {
				me._menu.style.transition='none';
			} else {
				me._menu.style.transition='all 1000ms ease 0ms';
			}
			if (flag) {
				me._menu.ggParameter.rx=0;me._menu.ggParameter.ry=0;
			} else {
				me._menu.ggParameter.rx=0;me._menu.ggParameter.ry=500;
			}
				me._menu.style.transform=parameterToTransform(me._menu.ggParameter);
			me._menu.ggPositonActive=!flag;
			var flag=me._rectangle_3.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				me._rectangle_3.style.transition='none';
			} else {
				me._rectangle_3.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				me._rectangle_3.style.opacity='0.5';
				me._rectangle_3.style.visibility=me._rectangle_3.ggVisible?'inherit':'hidden';
			} else {
				me._rectangle_3.style.opacity='1';
				me._rectangle_3.style.visibility=me._rectangle_3.ggVisible?'inherit':'hidden';
			}
			me._rectangle_3.ggOpacitiyActive=!flag;
			me._fechar.ggVisible = !me._fechar.ggVisible;
			var flag=me._fechar.ggVisible;
			me._fechar.style.transition='none';
			me._fechar.style.visibility=((flag)&&(Number(me._fechar.style.opacity)>0||!me._fechar.style.opacity))?'inherit':'hidden';
		}
		me._rectangle_3.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_1=document.createElement('div');
		els=me._text_1__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 1";
		el.ggDx=-76;
		el.ggDy=-2;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : rgba(0,0,0,1);';
		hs+='height : 25px;';
		hs+='left : calc(50% - ((76px + 0px) / 2) - 76px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((25px + 0px) / 2) - 2px);';
		hs+='visibility : inherit;';
		hs+='width : 76px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: inherit;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_1.ggUpdateText=function() {
			var params = [];
			var hs = player._("Menu", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_1.ggUpdateText();
		el.appendChild(els);
		me._text_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_1.ggUpdatePosition=function (useTransition) {
		}
		me._rectangle_3.appendChild(me._text_1);
		el=me._fechar=document.createElement('div');
		els=me._fechar__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Fechar";
		el.ggDx=70;
		el.ggDy=-2;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : rgba(0,0,0,1);';
		hs+='height : 25px;';
		hs+='left : calc(50% - ((76px + 0px) / 2) + 70px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((25px + 0px) / 2) - 2px);';
		hs+='visibility : hidden;';
		hs+='width : 76px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: lighter;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._fechar.ggUpdateText=function() {
			var params = [];
			var hs = player._("Fechar", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._fechar.ggUpdateText();
		el.appendChild(els);
		me._fechar.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._fechar.ggUpdatePosition=function (useTransition) {
		}
		me._rectangle_3.appendChild(me._fechar);
		me._svg_2.appendChild(me._rectangle_3);
		el=me._menu=document.createElement('div');
		el.ggId="Menu";
		el.ggParameter={ rx:0,ry:0,a:0,sx:0.95,sy:0.95,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 405px;';
		hs+='left : 0px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : -409px;';
		hs+='visibility : hidden;';
		hs+='width : 211px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		el.style.transform=parameterToTransform(el.ggParameter);
		me._menu.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._menu.ggUpdatePosition=function (useTransition) {
		}
		el=me._menu_1=document.createElement('div');
		el.ggId="Menu_1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 85.679%;';
		hs+='left : 0px;';
		hs+='opacity : 0.79999;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='0% 0%';
		me._menu_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._menu_1.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._menu_1);
		el=me._bt_pontes=document.createElement('div');
		els=me._bt_pontes__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_pontes";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 295px;';
		hs+='visibility : inherit;';
		hs+='width : 196px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre-line;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_pontes.ggUpdateText=function() {
			var params = [];
			var hs = player._("Ponte: Rio Machado \/ Bom Ser\xe1", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_pontes.ggUpdateText();
		el.appendChild(els);
		me._bt_pontes.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_pontes.onclick=function (e) {
			me._video_rec_ponte.style.transition='none';
			me._video_rec_ponte.style.visibility=(Number(me._video_rec_ponte.style.opacity)>0||!me._video_rec_ponte.style.opacity)?'inherit':'hidden';
			me._video_rec_ponte.ggVisible=true;
			if (me._video_ponte.ggApiPlayer) {
				if (me._video_ponte.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_ponte.ggApiPlayer.playVideo();
					};
					if (me._video_ponte.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_ponte.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_ponte.ggApiPlayerType == 'vimeo') {
					me._video_ponte.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_Ponte","1");
			}
		}
		me._bt_pontes.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_pontes.style.transition='none';
			} else {
				me._bt_pontes.style.transition='all 500ms ease 0ms';
			}
			me._bt_pontes.ggParameter.rx=20;me._bt_pontes.ggParameter.ry=0;
			me._bt_pontes.style.transform=parameterToTransform(me._bt_pontes.ggParameter);
			me.elementMouseOver['bt_pontes']=true;
		}
		me._bt_pontes.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_pontes.style.transition='none';
			} else {
				me._bt_pontes.style.transition='all 500ms ease 0ms';
			}
			me._bt_pontes.ggParameter.rx=0;me._bt_pontes.ggParameter.ry=0;
			me._bt_pontes.style.transform=parameterToTransform(me._bt_pontes.ggParameter);
			me.elementMouseOver['bt_pontes']=false;
		}
		me._bt_pontes.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_pontes);
		el=me._bt_fotos_cidade=document.createElement('div');
		els=me._bt_fotos_cidade__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_fotos_cidade";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 259px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_fotos_cidade.ggUpdateText=function() {
			var params = [];
			var hs = player._("Fotos A\xe9reas", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_fotos_cidade.ggUpdateText();
		el.appendChild(els);
		me._bt_fotos_cidade.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_fotos_cidade.onclick=function (e) {
			me._fotos_cidade.style.transition='none';
			me._fotos_cidade.style.visibility=(Number(me._fotos_cidade.style.opacity)>0||!me._fotos_cidade.style.opacity)?'inherit':'hidden';
			me._fotos_cidade.ggVisible=true;
		}
		me._bt_fotos_cidade.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_fotos_cidade.style.transition='none';
			} else {
				me._bt_fotos_cidade.style.transition='all 500ms ease 0ms';
			}
			me._bt_fotos_cidade.ggParameter.rx=20;me._bt_fotos_cidade.ggParameter.ry=0;
			me._bt_fotos_cidade.style.transform=parameterToTransform(me._bt_fotos_cidade.ggParameter);
			me.elementMouseOver['bt_fotos_cidade']=true;
		}
		me._bt_fotos_cidade.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_fotos_cidade.style.transition='none';
			} else {
				me._bt_fotos_cidade.style.transition='all 500ms ease 0ms';
			}
			me._bt_fotos_cidade.ggParameter.rx=0;me._bt_fotos_cidade.ggParameter.ry=0;
			me._bt_fotos_cidade.style.transform=parameterToTransform(me._bt_fotos_cidade.ggParameter);
			me.elementMouseOver['bt_fotos_cidade']=false;
		}
		me._bt_fotos_cidade.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_fotos_cidade);
		el=me._bt_academia=document.createElement('div');
		els=me._bt_academia__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_academia";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 223px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_academia.ggUpdateText=function() {
			var params = [];
			var hs = player._("Academia da Sa\xfade", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_academia.ggUpdateText();
		el.appendChild(els);
		me._bt_academia.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_academia.onclick=function (e) {
			player.openNext("{node1}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_academia.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_academia.style.transition='none';
			} else {
				me._bt_academia.style.transition='all 500ms ease 0ms';
			}
			me._bt_academia.ggParameter.rx=20;me._bt_academia.ggParameter.ry=0;
			me._bt_academia.style.transform=parameterToTransform(me._bt_academia.ggParameter);
			me.elementMouseOver['bt_academia']=true;
		}
		me._bt_academia.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_academia.style.transition='none';
			} else {
				me._bt_academia.style.transition='all 500ms ease 0ms';
			}
			me._bt_academia.ggParameter.rx=0;me._bt_academia.ggParameter.ry=0;
			me._bt_academia.style.transform=parameterToTransform(me._bt_academia.ggParameter);
			me.elementMouseOver['bt_academia']=false;
		}
		me._bt_academia.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_academia);
		el=me._bt_restaurante=document.createElement('div');
		els=me._bt_restaurante__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_restaurante";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 188px;';
		hs+='visibility : inherit;';
		hs+='width : 194px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_restaurante.ggUpdateText=function() {
			var params = [];
			var hs = player._("Restaurante Comunit\xe1rio", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_restaurante.ggUpdateText();
		el.appendChild(els);
		me._bt_restaurante.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_restaurante.onclick=function (e) {
			player.openNext("{node11}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._bt_restaurante.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_restaurante.style.transition='none';
			} else {
				me._bt_restaurante.style.transition='all 500ms ease 0ms';
			}
			me._bt_restaurante.ggParameter.rx=20;me._bt_restaurante.ggParameter.ry=0;
			me._bt_restaurante.style.transform=parameterToTransform(me._bt_restaurante.ggParameter);
			me.elementMouseOver['bt_restaurante']=true;
		}
		me._bt_restaurante.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_restaurante.style.transition='none';
			} else {
				me._bt_restaurante.style.transition='all 500ms ease 0ms';
			}
			me._bt_restaurante.ggParameter.rx=0;me._bt_restaurante.ggParameter.ry=0;
			me._bt_restaurante.style.transform=parameterToTransform(me._bt_restaurante.ggParameter);
			me.elementMouseOver['bt_restaurante']=false;
		}
		me._bt_restaurante.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_restaurante);
		el=me._bt_coreto=document.createElement('div');
		els=me._bt_coreto__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_coreto";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 152px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_coreto.ggUpdateText=function() {
			var params = [];
			var hs = player._("Pra\xe7a do Coreto", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_coreto.ggUpdateText();
		el.appendChild(els);
		me._bt_coreto.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_coreto.onclick=function (e) {
			player.openNext("{node9}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_coreto.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_coreto.style.transition='none';
			} else {
				me._bt_coreto.style.transition='all 500ms ease 0ms';
			}
			me._bt_coreto.ggParameter.rx=20;me._bt_coreto.ggParameter.ry=0;
			me._bt_coreto.style.transform=parameterToTransform(me._bt_coreto.ggParameter);
			me.elementMouseOver['bt_coreto']=true;
		}
		me._bt_coreto.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_coreto.style.transition='none';
			} else {
				me._bt_coreto.style.transition='all 500ms ease 0ms';
			}
			me._bt_coreto.ggParameter.rx=0;me._bt_coreto.ggParameter.ry=0;
			me._bt_coreto.style.transform=parameterToTransform(me._bt_coreto.ggParameter);
			me.elementMouseOver['bt_coreto']=false;
		}
		me._bt_coreto.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_coreto);
		el=me._bt_matriz=document.createElement('div');
		els=me._bt_matriz__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_matriz";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 116px;';
		hs+='visibility : inherit;';
		hs+='width : 196px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_matriz.ggUpdateText=function() {
			var params = [];
			var hs = player._("Pra\xe7a da Matriz", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_matriz.ggUpdateText();
		el.appendChild(els);
		me._bt_matriz.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_matriz.onclick=function (e) {
			player.openNext("{node8}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_matriz.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_matriz.style.transition='none';
			} else {
				me._bt_matriz.style.transition='all 500ms ease 0ms';
			}
			me._bt_matriz.ggParameter.rx=20;me._bt_matriz.ggParameter.ry=0;
			me._bt_matriz.style.transform=parameterToTransform(me._bt_matriz.ggParameter);
			me.elementMouseOver['bt_matriz']=true;
		}
		me._bt_matriz.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_matriz.style.transition='none';
			} else {
				me._bt_matriz.style.transition='all 500ms ease 0ms';
			}
			me._bt_matriz.ggParameter.rx=0;me._bt_matriz.ggParameter.ry=0;
			me._bt_matriz.style.transform=parameterToTransform(me._bt_matriz.ggParameter);
			me.elementMouseOver['bt_matriz']=false;
		}
		me._bt_matriz.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_matriz);
		el=me._bt_cristo=document.createElement('div');
		els=me._bt_cristo__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_cristo";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 80px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_cristo.ggUpdateText=function() {
			var params = [];
			var hs = player._("Cristo", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_cristo.ggUpdateText();
		el.appendChild(els);
		me._bt_cristo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_cristo.onclick=function (e) {
			player.openNext("{node3}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_cristo.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_cristo.style.transition='none';
			} else {
				me._bt_cristo.style.transition='all 500ms ease 0ms';
			}
			me._bt_cristo.ggParameter.rx=20;me._bt_cristo.ggParameter.ry=0;
			me._bt_cristo.style.transform=parameterToTransform(me._bt_cristo.ggParameter);
			me.elementMouseOver['bt_cristo']=true;
		}
		me._bt_cristo.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_cristo.style.transition='none';
			} else {
				me._bt_cristo.style.transition='all 500ms ease 0ms';
			}
			me._bt_cristo.ggParameter.rx=0;me._bt_cristo.ggParameter.ry=0;
			me._bt_cristo.style.transform=parameterToTransform(me._bt_cristo.ggParameter);
			me.elementMouseOver['bt_cristo']=false;
		}
		me._bt_cristo.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_cristo);
		el=me._bt_estadio=document.createElement('div');
		els=me._bt_estadio__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_estadio";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 44px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_estadio.ggUpdateText=function() {
			var params = [];
			var hs = player._("Est\xe1dio", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_estadio.ggUpdateText();
		el.appendChild(els);
		me._bt_estadio.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_estadio.onclick=function (e) {
			player.openNext("{node6}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_estadio.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_estadio.style.transition='none';
			} else {
				me._bt_estadio.style.transition='all 500ms ease 0ms';
			}
			me._bt_estadio.ggParameter.rx=20;me._bt_estadio.ggParameter.ry=0;
			me._bt_estadio.style.transform=parameterToTransform(me._bt_estadio.ggParameter);
			me.elementMouseOver['bt_estadio']=true;
		}
		me._bt_estadio.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_estadio.style.transition='none';
			} else {
				me._bt_estadio.style.transition='all 500ms ease 0ms';
			}
			me._bt_estadio.ggParameter.rx=0;me._bt_estadio.ggParameter.ry=0;
			me._bt_estadio.style.transform=parameterToTransform(me._bt_estadio.ggParameter);
			me.elementMouseOver['bt_estadio']=false;
		}
		me._bt_estadio.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_estadio);
		el=me._bt_livia=document.createElement('div');
		els=me._bt_livia__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_livia";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 9px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_livia.ggUpdateText=function() {
			var params = [];
			var hs = player._("Escola L\xedvia Lorene", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_livia.ggUpdateText();
		el.appendChild(els);
		me._bt_livia.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_livia.onclick=function (e) {
			player.openNext("{node4}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_livia.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_livia.style.transition='none';
			} else {
				me._bt_livia.style.transition='all 500ms ease 0ms';
			}
			me._bt_livia.ggParameter.rx=20;me._bt_livia.ggParameter.ry=0;
			me._bt_livia.style.transform=parameterToTransform(me._bt_livia.ggParameter);
			me.elementMouseOver['bt_livia']=true;
		}
		me._bt_livia.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_livia.style.transition='none';
			} else {
				me._bt_livia.style.transition='all 500ms ease 0ms';
			}
			me._bt_livia.ggParameter.rx=0;me._bt_livia.ggParameter.ry=0;
			me._bt_livia.style.transform=parameterToTransform(me._bt_livia.ggParameter);
			me.elementMouseOver['bt_livia']=false;
		}
		me._bt_livia.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_livia);
		me._svg_2.appendChild(me._menu);
		me.divSkin.appendChild(me._svg_2);
		el=me._videos=document.createElement('div');
		el.ggId="Videos";
		el.ggDx=0;
		el.ggDy=-1;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((281.25% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='visibility : inherit;';
		hs+='width : 281.25%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._videos.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._videos.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_rec_ubs_araci=document.createElement('div');
		el.ggId="video_rec_UBS_Araci";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_ubs_araci.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_ubs_araci.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_ubs_araci.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_ubs_araci.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_ubs_araci.style.transition='transform 0s';
				if (me._video_rec_ubs_araci.ggCurrentLogicStateScaling == 0) {
					me._video_rec_ubs_araci.ggParameter.sx = 0.6;
					me._video_rec_ubs_araci.ggParameter.sy = 0.6;
					me._video_rec_ubs_araci.style.transform=parameterToTransform(me._video_rec_ubs_araci.ggParameter);
					skin.updateSize(me._video_rec_ubs_araci);
				}
				else {
					me._video_rec_ubs_araci.ggParameter.sx = 1;
					me._video_rec_ubs_araci.ggParameter.sy = 1;
					me._video_rec_ubs_araci.style.transform=parameterToTransform(me._video_rec_ubs_araci.ggParameter);
					skin.updateSize(me._video_rec_ubs_araci);
				}
			}
		}
		me._video_rec_ubs_araci.logicBlock_scaling();
		me._video_rec_ubs_araci.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_ubs_araci=document.createElement('div');
		me._video_ubs_araci.seekbars = [];
		me._video_ubs_araci.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_ubs_araci.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_ubs_araci.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_ubs_araci.hasChildNodes()) {
				me._video_ubs_araci.removeChild(me._video_ubs_araci.lastChild);
			}
			if (me._video_ubs_araci__vid) {
				me._video_ubs_araci__vid.pause();
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_ubs_araci.ggVideoNotLoaded == false && me._video_ubs_araci.ggDeactivate && player.isPlaying('video_ubs_araci')) { me._video_ubs_araci.ggDeactivate(); }
				me._video_ubs_araci.ggVideoNotLoaded = true;
			var mediaObj = player.getMediaObject('video_ubs_araci');
			if (mediaObj) {
				mediaObj.autoplay = false;
			}
				return;
			}
			me._video_ubs_araci.ggVideoNotLoaded = false;
			me._video_ubs_araci__vid=document.createElement('video');
			me._video_ubs_araci__vid.className='ggskin ggskin_video';
			me._video_ubs_araci__vid.setAttribute('width', '100%');
			me._video_ubs_araci__vid.setAttribute('height', '100%');
			me._video_ubs_araci__vid.setAttribute('crossOrigin', 'anonymous');
			me._video_ubs_araci__vid.setAttribute('controlsList', 'nodownload');
			me._video_ubs_araci__vid.setAttribute('disablepictureinpicture', 'true');
			me._video_ubs_araci__vid.setAttribute('oncontextmenu', 'return false;');
			me._video_ubs_araci__vid.setAttribute('controls', '');
			me._video_ubs_araci__source=document.createElement('source');
			me._video_ubs_araci__source.setAttribute('src', media);
			me._video_ubs_araci__vid.setAttribute('playsinline', 'playsinline');
			me._video_ubs_araci__vid.setAttribute('style', ';');
			me._video_ubs_araci__vid.style.outline = 'none';
			me._video_ubs_araci__vid.appendChild(me._video_ubs_araci__source);
			me._video_ubs_araci.appendChild(me._video_ubs_araci__vid);
			var videoEl = player.registerVideoElement('Video_UBS_Araci', me._video_ubs_araci__vid);
			videoEl.autoplay = false;
			player.changeVolume('Video_UBS_Araci', 0.0);
			notifySeekbars();
			me._video_ubs_araci.ggVideoSource = media;
		}
		el.ggId="Video_UBS_Araci";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_ubs_araci.ggIsActive=function() {
			if (me._video_ubs_araci__vid != null) {
				return (me._video_ubs_araci__vid.paused == false && me._video_ubs_araci__vid.ended == false);
			} else {
				return false;
			}
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_ubs_araci.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_ubs_araci.appendChild(me._video_ubs_araci);
		el=me._svg_ubs_araci=document.createElement('div');
		els=me._svg_ubs_araci__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_ubs_araci__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _UBS_Araci";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_ubs_araci.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_ubs_araci.onclick=function (e) {
			me._video_rec_ubs_araci.style.transition='none';
			me._video_rec_ubs_araci.style.visibility='hidden';
			me._video_rec_ubs_araci.ggVisible=false;
			if (me._video_ubs_araci.ggApiPlayer) {
				if (me._video_ubs_araci.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_ubs_araci.ggApiPlayer.pauseVideo();
						me._video_ubs_araci.ggApiPlayer.seekTo(0);
					};
					if (me._video_ubs_araci.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_ubs_araci.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_ubs_araci.ggApiPlayerType == 'vimeo') {
					me._video_ubs_araci.ggApiPlayer.pause();
					me._video_ubs_araci.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_UBS_Araci");
			}
		}
		me._svg_ubs_araci.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_ubs_araci.appendChild(me._svg_ubs_araci);
		me._videos.appendChild(me._video_rec_ubs_araci);
		el=me._video_rec_ponte=document.createElement('div');
		el.ggId="video_rec_ponte";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_ponte.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_ponte.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_ponte.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_ponte.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_ponte.style.transition='transform 0s';
				if (me._video_rec_ponte.ggCurrentLogicStateScaling == 0) {
					me._video_rec_ponte.ggParameter.sx = 0.6;
					me._video_rec_ponte.ggParameter.sy = 0.6;
					me._video_rec_ponte.style.transform=parameterToTransform(me._video_rec_ponte.ggParameter);
					skin.updateSize(me._video_rec_ponte);
				}
				else {
					me._video_rec_ponte.ggParameter.sx = 1;
					me._video_rec_ponte.ggParameter.sy = 1;
					me._video_rec_ponte.style.transform=parameterToTransform(me._video_rec_ponte.ggParameter);
					skin.updateSize(me._video_rec_ponte);
				}
			}
		}
		me._video_rec_ponte.logicBlock_scaling();
		me._video_rec_ponte.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_ponte=document.createElement('div');
		me._video_ponte.seekbars = [];
		me._video_ponte.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_ponte.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_ponte.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_ponte.hasChildNodes()) {
				me._video_ponte.removeChild(me._video_ponte.lastChild);
			}
			if (me._video_ponte__vid) {
				me._video_ponte__vid.pause();
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_ponte.ggVideoNotLoaded == false && me._video_ponte.ggDeactivate && player.isPlaying('video_ponte')) { me._video_ponte.ggDeactivate(); }
				me._video_ponte.ggVideoNotLoaded = true;
			var mediaObj = player.getMediaObject('video_ponte');
			if (mediaObj) {
				mediaObj.autoplay = false;
			}
				return;
			}
			me._video_ponte.ggVideoNotLoaded = false;
			me._video_ponte__vid=document.createElement('video');
			me._video_ponte__vid.className='ggskin ggskin_video';
			me._video_ponte__vid.setAttribute('width', '100%');
			me._video_ponte__vid.setAttribute('height', '100%');
			me._video_ponte__vid.setAttribute('crossOrigin', 'anonymous');
			me._video_ponte__vid.setAttribute('controlsList', 'nodownload');
			me._video_ponte__vid.setAttribute('disablepictureinpicture', 'true');
			me._video_ponte__vid.setAttribute('oncontextmenu', 'return false;');
			me._video_ponte__vid.setAttribute('controls', '');
			me._video_ponte__source=document.createElement('source');
			me._video_ponte__source.setAttribute('src', media);
			me._video_ponte__vid.setAttribute('playsinline', 'playsinline');
			me._video_ponte__vid.setAttribute('style', ';');
			me._video_ponte__vid.style.outline = 'none';
			me._video_ponte__vid.appendChild(me._video_ponte__source);
			me._video_ponte.appendChild(me._video_ponte__vid);
			var videoEl = player.registerVideoElement('Video_Ponte', me._video_ponte__vid);
			videoEl.autoplay = false;
			player.changeVolume('Video_Ponte', 0.0);
			notifySeekbars();
			me._video_ponte.ggVideoSource = media;
		}
		el.ggId="Video_Ponte";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_ponte.ggIsActive=function() {
			if (me._video_ponte__vid != null) {
				return (me._video_ponte__vid.paused == false && me._video_ponte__vid.ended == false);
			} else {
				return false;
			}
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_ponte.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_ponte.appendChild(me._video_ponte);
		el=me._svg_ponte=document.createElement('div');
		els=me._svg_ponte__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_ponte__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _ponte";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_ponte.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_ponte.onclick=function (e) {
			me._video_rec_ponte.style.transition='none';
			me._video_rec_ponte.style.visibility='hidden';
			me._video_rec_ponte.ggVisible=false;
			if (me._video_ponte.ggApiPlayer) {
				if (me._video_ponte.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_ponte.ggApiPlayer.pauseVideo();
						me._video_ponte.ggApiPlayer.seekTo(0);
					};
					if (me._video_ponte.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_ponte.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_ponte.ggApiPlayerType == 'vimeo') {
					me._video_ponte.ggApiPlayer.pause();
					me._video_ponte.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_Ponte");
			}
		}
		me._svg_ponte.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_ponte.appendChild(me._svg_ponte);
		me._videos.appendChild(me._video_rec_ponte);
		me.divSkin.appendChild(me._videos);
		el=me._fotos=document.createElement('div');
		el.ggId="Fotos";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 100%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._fotos.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._fotos.ggUpdatePosition=function (useTransition) {
		}
		el=me._restaurante=document.createElement('div');
		el.ggId="restaurante";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._restaurante.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._restaurante.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("restaurante") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._restaurante.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._restaurante.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._restaurante.style.transition='';
				if (me._restaurante.ggCurrentLogicStateVisible == 0) {
					me._restaurante.style.visibility=(Number(me._restaurante.style.opacity)>0||!me._restaurante.style.opacity)?'inherit':'hidden';
					me._restaurante.ggVisible=true;
				}
				else {
					me._restaurante.style.visibility="hidden";
					me._restaurante.ggVisible=false;
				}
			}
		}
		me._restaurante.logicBlock_visible();
		me._restaurante.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_4=document.createElement('div');
		els=me._text_4__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_4.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe name=\"myiFrame\" width=\"100%\" height=\"100%px\" src=\"https:\/\/riotour360.com\/tour\/arraias\/galeria\/restaurante\/index.html\" scrolling=\"no\" marginwidth=\"0\" marginheight=\"0\" style=\"border:0px none #ffffff;\"><\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_4.ggUpdateText();
		el.appendChild(els);
		me._text_4.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_4.ggUpdatePosition=function (useTransition) {
		}
		me._restaurante.appendChild(me._text_4);
		el=me._svg_fotos=document.createElement('div');
		els=me._svg_fotos__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos.ggUpdatePosition=function (useTransition) {
		}
		me._restaurante.appendChild(me._svg_fotos);
		me._fotos.appendChild(me._restaurante);
		el=me._praca_matriz=document.createElement('div');
		el.ggId="praca_matriz";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._praca_matriz.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._praca_matriz.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("praca_matriz") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._praca_matriz.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._praca_matriz.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._praca_matriz.style.transition='';
				if (me._praca_matriz.ggCurrentLogicStateVisible == 0) {
					me._praca_matriz.style.visibility=(Number(me._praca_matriz.style.opacity)>0||!me._praca_matriz.style.opacity)?'inherit':'hidden';
					me._praca_matriz.ggVisible=true;
				}
				else {
					me._praca_matriz.style.visibility="hidden";
					me._praca_matriz.ggVisible=false;
				}
			}
		}
		me._praca_matriz.logicBlock_visible();
		me._praca_matriz.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_4_5=document.createElement('div');
		els=me._text_4_5__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4_5";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_4_5.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe name=\"myiFrame\" width=\"100%\" height=\"100%px\" src=\"https:\/\/riotour360.com\/tour\/arraias\/galeria\/praca_matriz\/index.html\" scrolling=\"no\" marginwidth=\"0\" marginheight=\"0\" style=\"border:0px none #ffffff;\"><\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_4_5.ggUpdateText();
		el.appendChild(els);
		me._text_4_5.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_4_5.ggUpdatePosition=function (useTransition) {
		}
		me._praca_matriz.appendChild(me._text_4_5);
		el=me._svg_fotos_4=document.createElement('div');
		els=me._svg_fotos_4__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos_4__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos_4";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos_4.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos_4.onclick=function (e) {
			me._praca_matriz.style.transition='none';
			me._praca_matriz.style.visibility='hidden';
			me._praca_matriz.ggVisible=false;
		}
		me._svg_fotos_4.ggUpdatePosition=function (useTransition) {
		}
		me._praca_matriz.appendChild(me._svg_fotos_4);
		me._fotos.appendChild(me._praca_matriz);
		el=me._estadio=document.createElement('div');
		el.ggId="estadio";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._estadio.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._estadio.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("estadio") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._estadio.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._estadio.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._estadio.style.transition='';
				if (me._estadio.ggCurrentLogicStateVisible == 0) {
					me._estadio.style.visibility=(Number(me._estadio.style.opacity)>0||!me._estadio.style.opacity)?'inherit':'hidden';
					me._estadio.ggVisible=true;
				}
				else {
					me._estadio.style.visibility="hidden";
					me._estadio.ggVisible=false;
				}
			}
		}
		me._estadio.logicBlock_visible();
		me._estadio.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_4_4=document.createElement('div');
		els=me._text_4_4__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4_4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_4_4.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe name=\"myiFrame\" width=\"100%\" height=\"100%px\" src=\"https:\/\/riotour360.com\/tour\/arraias\/galeria\/estadio\/index.html\" scrolling=\"no\" marginwidth=\"0\" marginheight=\"0\" style=\"border:0px none #ffffff;\"><\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_4_4.ggUpdateText();
		el.appendChild(els);
		me._text_4_4.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_4_4.ggUpdatePosition=function (useTransition) {
		}
		me._estadio.appendChild(me._text_4_4);
		el=me._svg_fotos_3=document.createElement('div');
		els=me._svg_fotos_3__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos_3__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos_3";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos_3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos_3.onclick=function (e) {
			me._estadio.style.transition='none';
			me._estadio.style.visibility='hidden';
			me._estadio.ggVisible=false;
		}
		me._svg_fotos_3.ggUpdatePosition=function (useTransition) {
		}
		me._estadio.appendChild(me._svg_fotos_3);
		me._fotos.appendChild(me._estadio);
		el=me._escola=document.createElement('div');
		el.ggId="escola";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._escola.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._escola.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("escola") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._escola.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._escola.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._escola.style.transition='';
				if (me._escola.ggCurrentLogicStateVisible == 0) {
					me._escola.style.visibility=(Number(me._escola.style.opacity)>0||!me._escola.style.opacity)?'inherit':'hidden';
					me._escola.ggVisible=true;
				}
				else {
					me._escola.style.visibility="hidden";
					me._escola.ggVisible=false;
				}
			}
		}
		me._escola.logicBlock_visible();
		me._escola.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_4_3=document.createElement('div');
		els=me._text_4_3__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4_3";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_4_3.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe name=\"myiFrame\" width=\"100%\" height=\"100%px\" src=\"https:\/\/riotour360.com\/tour\/arraias\/galeria\/escola\/index.html\" scrolling=\"no\" marginwidth=\"0\" marginheight=\"0\" style=\"border:0px none #ffffff;\"><\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_4_3.ggUpdateText();
		el.appendChild(els);
		me._text_4_3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_4_3.ggUpdatePosition=function (useTransition) {
		}
		me._escola.appendChild(me._text_4_3);
		el=me._svg_fotos_2=document.createElement('div');
		els=me._svg_fotos_2__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos_2__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos_2";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos_2.onclick=function (e) {
			me._escola.style.transition='none';
			me._escola.style.visibility='hidden';
			me._escola.ggVisible=false;
		}
		me._svg_fotos_2.ggUpdatePosition=function (useTransition) {
		}
		me._escola.appendChild(me._svg_fotos_2);
		me._fotos.appendChild(me._escola);
		me.divSkin.appendChild(me._fotos);
		el=me._fotos_cidade=document.createElement('div');
		el.ggId="Fotos_cidade";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 100%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._fotos_cidade.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._fotos_cidade.ggUpdatePosition=function (useTransition) {
		}
		el=me._cidade=document.createElement('div');
		el.ggId="cidade";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._cidade.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._cidade.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_4_2=document.createElement('div');
		els=me._text_4_2__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4_2";
		el.ggDx=-1;
		el.ggDy=-1;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_4_2.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe name=\"myiFrame\" width=\"100%\" height=\"100%px\" src=\"https:\/\/riotour360.com\/tour\/arraias\/galeria\/cidade\/index.html\" scrolling=\"no\" marginwidth=\"0\" marginheight=\"0\" style=\"border:0px none #ffffff;\"><\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_4_2.ggUpdateText();
		el.appendChild(els);
		me._text_4_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_4_2.ggUpdatePosition=function (useTransition) {
		}
		me._cidade.appendChild(me._text_4_2);
		el=me._svg_fotos_1=document.createElement('div');
		els=me._svg_fotos_1__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos_1__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos_1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos_1.onclick=function (e) {
			me._cidade.style.transition='none';
			me._cidade.style.visibility='hidden';
			me._cidade.ggVisible=false;
		}
		me._svg_fotos_1.ggUpdatePosition=function (useTransition) {
		}
		me._cidade.appendChild(me._svg_fotos_1);
		me._fotos_cidade.appendChild(me._cidade);
		me.divSkin.appendChild(me._fotos_cidade);
		el=me._container_intro=document.createElement('div');
		el.ggId="Container_intro";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 100%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._container_intro.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._container_intro.ggUpdatePosition=function (useTransition) {
		}
		el=me._rectangle_1_1=document.createElement('div');
		el.ggId="Rectangle 1_1";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._rectangle_1_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._rectangle_1_1.ggUpdatePosition=function (useTransition) {
		}
		me._container_intro.appendChild(me._rectangle_1_1);
		el=me._image_5=document.createElement('div');
		els=me._image_5__img=document.createElement('img');
		els.className='ggskin ggskin_image_5';
		hs=basePath + 'images/image_5.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 5";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 231px;';
		hs+='left : calc(50% - ((400px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((231px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 400px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_5.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_5.ggUpdatePosition=function (useTransition) {
		}
		el=me._rectangle_pular=document.createElement('div');
		el.ggId="Rectangle_pular";
		el.ggDx=0;
		el.ggDy=216;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 99px;';
		hs+='cursor : pointer;';
		hs+='height : 67px;';
		hs+='left : calc(50% - ((278px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((67px + 0px) / 2) + 216px);';
		hs+='visibility : inherit;';
		hs+='width : 278px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._rectangle_pular.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._rectangle_pular.onclick=function (e) {
			me._container_intro.style.transition='none';
			me._container_intro.style.opacity='0';
			me._container_intro.style.visibility='hidden';
				player.stopSound("Loc_01");
		}
		me._rectangle_pular.ggUpdatePosition=function (useTransition) {
		}
		el=me._boto_pular=document.createElement('div');
		els=me._boto_pular__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Bot\xe3o_pular";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : rgba(0,71,43,1);';
		hs+='height : 72px;';
		hs+='left : calc(50% - ((244px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((72px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 244px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 21px;';
		hs+='font-weight: 600;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._boto_pular.ggUpdateText=function() {
			var params = [];
			var hs = player._("Pular Introdu\xe7\xe3o", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._boto_pular.ggUpdateText();
		el.appendChild(els);
		me._boto_pular.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._boto_pular.onclick=function (e) {
			me._container_intro.style.transition='none';
			me._container_intro.style.visibility=(Number(me._container_intro.style.opacity)>0||!me._container_intro.style.opacity)?'inherit':'hidden';
			me._container_intro.ggVisible=true;
				player.stopSound("Loc_01");
		}
		me._boto_pular.ggUpdatePosition=function (useTransition) {
		}
		me._rectangle_pular.appendChild(me._boto_pular);
		me._image_5.appendChild(me._rectangle_pular);
		me._container_intro.appendChild(me._image_5);
		me.divSkin.appendChild(me._container_intro);
		me._image_6.logicBlock_alpha();
		me.elementMouseOver['bt_pontes']=false;
		me.elementMouseOver['bt_fotos_cidade']=false;
		me.elementMouseOver['bt_academia']=false;
		me.elementMouseOver['bt_restaurante']=false;
		me.elementMouseOver['bt_coreto']=false;
		me.elementMouseOver['bt_matriz']=false;
		me.elementMouseOver['bt_cristo']=false;
		me.elementMouseOver['bt_estadio']=false;
		me.elementMouseOver['bt_livia']=false;
		me._video_rec_ubs_araci.logicBlock_scaling();
		me._video_ubs_araci.ggInitMedia('media/UBS%20Araci%20Alves%20Parente_1.mp4');
		me._video_rec_ponte.logicBlock_scaling();
		me._video_ponte.ggInitMedia('media/PONTES%2002.mp4');
		me._restaurante.logicBlock_visible();
		me._praca_matriz.logicBlock_visible();
		me._estadio.logicBlock_visible();
		me._escola.logicBlock_visible();
		player.addListener('changenode', function(event) {
			me._image_6.logicBlock_alpha();
			me._restaurante.logicBlock_visible();
			me._praca_matriz.logicBlock_visible();
			me._estadio.logicBlock_visible();
			me._escola.logicBlock_visible();
		});
		player.addListener('configloaded', function(event) {
			me._video_rec_ubs_araci.logicBlock_scaling();
			me._video_rec_ponte.logicBlock_scaling();
		});
		player.addListener('sizechanged', function(event) {
			me._variable_resp_phone.logicBlock();
			me._video_rec_ubs_araci.logicBlock_scaling();
			me._video_rec_ponte.logicBlock_scaling();
		});
	};
	function SkinHotspotClass_ht_video(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video=document.createElement('div');
		el.ggId="ht_video";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video.onclick=function (e) {
				player.playSound("Video_UBS_Novo","1");
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video.appendChild(me._lottie_video);
		me.elementMouseOver['ht_video']=false;
			me.__div = me._ht_video;
	};
	function SkinHotspotClass_ht_node(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_node=document.createElement('div');
		el.ggId="ht_node";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_node.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_node.onclick=function (e) {
			player.openNext(player._(me.hotspot.url),"");
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_node']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_node']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_1=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_1.json',
			autoplay: false,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie 1";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 80px;';
		hs+='left : calc(50% - ((80px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 80px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_1.ggUpdatePosition=function (useTransition) {
		}
		me._ht_node.appendChild(me._lottie_1);
		me.elementMouseOver['ht_node']=false;
		me._lottie_1.ggLottie.loop = true;
		me._lottie_1.addEventListener('mouseenter', function() {
			me._lottie_1.ggLottie.stop();
			me._lottie_1.ggLottie.setDirection(1);
			me._lottie_1.ggLottie.play();
		});
		me._lottie_1.addEventListener('mouseleave', function() {
			me._lottie_1.ggLottie.goToAndStop(0);
		});
			me.__div = me._ht_node;
	};
	me.addSkinHotspot=function(hotspot) {
		var hsinst = null;
			if (hotspot.skinid=='ht_node') {
				hotspot.skinid = 'ht_node';
				hsinst = new SkinHotspotClass_ht_node(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
		{
				hotspot.skinid = 'ht_video';
				hsinst = new SkinHotspotClass_ht_video(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		}
		return hsinst;
	}
	me.removeSkinHotspots=function() {
		hotspotTemplates = {};
	}
	player.addListener('hotspotsremoved',function() {
			me.removeSkinHotspots();
	});
	player.addListener('changenode', function() {
		me.ggUserdata=player.userdata;
	});
	me.skinTimerEvent=function() {
		if (player.isInVR()) return;
		me.ggCurrentTime=new Date().getTime();
		for (const id in hotspotTemplates) {
			const tmpl=hotspotTemplates[id];
			tmpl.forEach(function(hotspot) {
				if (hotspot.hotspotTimerEvent) {
					hotspot.hotspotTimerEvent();
				}
			});
		};
	};
	player.addListener('timer', me.skinTimerEvent);
	me.addSkin();
	var style = document.createElement('style');
	style.type = 'text/css';
	style.appendChild(document.createTextNode('.ggskin { font-family: Verdana, Arial, Helvetica, sans-serif; font-size: 14px; line-height: normal; } .ggmarkdown p,.ggmarkdown h1,.ggmarkdown h2,.ggmarkdown h3,.ggmarkdown h4 { margin-top: 0px } .ggmarkdown { white-space:normal }'));
	document.head.appendChild(style);
	document.addEventListener('keyup', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onclick) activeElement.onclick();
		}
	});
	document.addEventListener('keydown', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onmousedown) activeElement.onmousedown();
		}
	});
	document.addEventListener('keyup', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onmouseup) activeElement.onmouseup();
		}
	});
	me.skinTimerEvent();
	document.fonts.onloadingdone = () => {
		me.updateSize(me.divSkin);
	}
};