import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ForkliftIcon = defineComponent({
  name: 'ForkliftIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 31V21H17V12H29V31Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M31 10V34H41M7 14V28', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '20', y: '28', width: '7', height: '5', rx: '1', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '13', cy: '35', r: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '26', cy: '35', r: '5', fill: '#264653' }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default ForkliftIcon;
