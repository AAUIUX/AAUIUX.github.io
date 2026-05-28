
;(function ( $, window, document, undefined ) {
    
    var Magican = {
        Easing: {
            linear:    'linear',
            easeIn:    'ease-in',
            easeOut:   'ease-out',
            easeInOut: 'ease-in-out'
        },
        transitionEnd: 'transitionend webkitTransitionEnd oTransitionEnd MSTransitionEnd'
    };
    
    /* Plugin */
    
    var pluginName = 'magican',
        defaults = {
            effects: "move", // move|scale|rotate|opacity
            speed:  "1s",
            easing: Magican.Easing.linear,
            coords: {},
            rotate: 360,
            scale: 2
        };
        
    function Plugin( element, command, options ) {
        this.element = element;
        this.currentPoint = 0;
        
        if (typeof command === 'object' && typeof options === 'undefined') {
            this.options = $.extend( {}, defaults, command) ;
        }
        
        if (typeof command === 'string' && typeof options === 'object') {
            this.options = $.extend( {}, defaults, options) ;
        }
        
        if (typeof command === 'string') {
            if (typeof options === 'undefined')
                return this.runCommand(command);
            if (typeof options === 'object')
                this.runCommand(command);
        }
        
        var dataAttr = $(this.element).data();
        for (var i in dataAttr) {
            if (i === 'coords') {
                this.options[ i ] = dataAttr[i].split('|');
            } else {
                this.options[ i ] = dataAttr[i];
            }
        }
        
        this._defaults = defaults;
        this._name = pluginName;
        this.init();
    }
    
    Plugin.prototype.init = function () {
        /* set initial element css required for animation */
        $(this.element).css({
            position: 'absolute',
            '-webkit-transition': 'all '+this.options.speed+' '+this.options.easing,
            '-moz-transition': 'all '+this.options.speed+' '+this.options.easing,
            'transition': 'all '+this.options.speed+' '+this.options.easing
        });
        
        // TODO play automaticaly option?
        //this.animate();
    };
    
    Plugin.prototype.animate = function () {
        
        var x = 0,
            y = 0;
        
        if ( !this.options.coords[this.currentPoint] ) this.currentPoint = 0;
        
        if ( $.isArray( this.options.coords ) ) {
            x = this.options.coords[this.currentPoint].split(':')[0];
            y = this.options.coords[this.currentPoint].split(':')[1];
        } else {
            x = this.options.coords.x;
            y = this.options.coords.y;
        }
        
        $(this.element).one(
            Magican.transitionEnd, 
            $.proxy(this.currentTransitionEnd, this)
        );
            
        var effects = this.options.effects.split('|');

        var effectsString = '';

        if ( effects.indexOf('move') > -1 ) {
            effectsString ='translate('+x+'px,'+y+'px)';
        }

        if ( effects.indexOf('scale') > -1 ) {
            effectsString += ' scale('+this.options.scale+')';
        }

        if ( effects.indexOf('rotate') > -1 ) {
            effectsString += ' rotate('+this.options.rotate+'deg)';
        }
        
        var self = this;
        
        setTimeout( function () {
            
            $(self.element).css({
                'transform': effectsString,
                '-moz-transform': effectsString,
                '-ms-transform': effectsString,
                '-webkit-transform': effectsString,
                '-o-transform': effectsString
            });
        }, 10);
    };
    
    Plugin.prototype.stop = function () {
        $(this.element).unbind( Magican.transitionEnd );
        $(this.element).css({
            '-webkit-transition': 'none',
            '-moz-transition': 'none',
            'transition': 'none',
            'transform': 'none',
            '-moz-transform': 'none',
            '-ms-transform': 'none',
            '-webkit-transform': 'none',
            '-o-transform': 'none'
        });
    };
    
    Plugin.prototype.pause = function () {
        $(this.element).unbind( Magican.transitionEnd );
        var currentX = $(this.element).offset().left;
        var currentY = $(this.element).offset().top;
        $(this.element).css({
            'transform': 'translate('+currentX+'px, '+currentY+'px)',
            '-moz-transform': 'translate('+currentX+'px, '+currentY+'px)',
            '-ms-transform': 'translate('+currentX+'px, '+currentY+'px)',
            '-webkit-transform': 'translate('+currentX+'px, '+currentY+'px)',
            '-o-transform': 'translate('+currentX+'px, '+currentY+'px)'
        });
    };
    
    Plugin.prototype.play = function () {
        this.animate();
    };
    
    Plugin.prototype.revert = function () {
        $(this.element).unbind( Magican.transitionEnd );
        $(this.element).css({
            'transform': 'none',
            '-moz-transform': 'none',
            '-ms-transform': 'none',
            '-webkit-transform': 'none',
            '-o-transform': 'none'
        });
    };
    
    Plugin.prototype.next = function () {
        
    };
    
    Plugin.prototype.prev = function () {
        
    };
    
    Plugin.prototype.currentTransitionEnd = function (event) {
        this.currentPoint++;
        if ( $.isArray( this.options.coords ) ) {
            if (this.options.coords[this.currentPoint]) {
                this.animate(this.currentPoint);
            } else {
                this.currentPoint = 0;
            }
        }
    };
    
    Plugin.prototype.runCommand = function (command) {
        if (typeof this[command] === 'function') 
            return this[command].call(this);
    };
    
    $.fn[pluginName] = function ( command, options ) {
        return this.each(function () {
            if (!$.data(this, 'plugin_' + pluginName)) {
                 $.data(this, 'plugin_' + pluginName, 
                new Plugin( this, command, options ));
            } else {
                if (typeof command === 'string') {
                    return $.data(this, 'plugin_' + pluginName).runCommand(command);
                }
            }
        });
    };
    
}(jQuery, window, document));

