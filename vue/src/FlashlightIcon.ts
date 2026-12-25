import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const FlashlightIcon = defineComponent({
  name: 'FlashlightIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'translate(-1 2)' }, [
          h('g', { transform: 'rotate(37 24 24)' }, [
          h('path', { d: 'M11 8H37L34 17L29 23V41H19V23L14 17Z', fill: '#264653' }),
          h('path', { d: 'M15 10H33L31 15H17Z', fill: '#E9C46A', stroke: 'none' }),
          h('circle', { cx: '24', cy: '30', r: '3', fill: '#E76F51', stroke: 'none' }),
        ]),
        ]),
      );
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

export default FlashlightIcon;
